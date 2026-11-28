"""Speech out: the finished N-ATLaS reply, spoken in a Nigerian voice.

NCAIR publishes no text-to-speech model, so this uses YarnGPT2b (Apache 2.0,
Nigerian-accented English, Yoruba, Igbo and Hausa). It only turns N-ATLaS's
finished sentence into sound; no understanding or answering happens here.

Usage follows the YarnGPT2b model card: a 360M language model writes audio codes
for the text, prompted with a reference speaker, and WavTokenizer turns the codes
into 24 kHz audio. The YarnGPT repo and the WavTokenizer checkpoint are fetched by
the notebook (see colab/); their paths come from config.
"""
from __future__ import annotations

import io
import logging
import math
import re
import struct
import sys
import threading

from config import settings

SAMPLE_RATE = 24000
# A real, short silence between sentences (added to the waveform, not as pause
# codes), so a sentence join sounds like a natural breath.
_GAP_SECONDS = 0.25
# Each decoded chunk is tapered this much at both edges before the chunks are
# joined. Chunks come from separate generate() calls, so their waveforms do not
# meet at zero at the seam; without the taper that jump in amplitude is a click,
# which is what made the reply crackle and sound broken mid-sentence.
_EDGE_FADE_SECONDS = 0.012
# Only a sentence longer than this is split; shorter sentences are voiced whole
# so their prosody never breaks partway through.
_WORDS_PER_CHUNK = 32

# The voices each language was trained with. A voice from the wrong language is
# the usual cause of speech that sounds nothing like the text.
LANGUAGES = {"en": "english", "pcm": "english", "yo": "yoruba", "ig": "igbo", "ha": "hausa"}
VOICES = {"english": "idera", "yoruba": "yoruba_female2", "igbo": "igbo_female2", "hausa": "hausa_female1"}

log = logging.getLogger("tts")
_lock = threading.Lock()
_audio_tokenizer = None
_model = None


class TTSError(RuntimeError):
    pass


def load() -> None:
    global _audio_tokenizer, _model
    if _model is not None:
        return
    if settings.yarngpt_dir not in sys.path:
        sys.path.insert(0, settings.yarngpt_dir)
    from transformers import AutoModelForCausalLM  # type: ignore
    from yarngpt.audiotokenizer import AudioTokenizerV2  # type: ignore

    _audio_tokenizer = AudioTokenizerV2(
        "saheedniyi/YarnGPT2b", settings.wavtokenizer_ckpt, settings.wavtokenizer_config
    )
    import torch  # type: ignore

    # Half precision on a GPU: the measured first run spent 35 s voicing two
    # sentences in the checkpoint's 32-bit weights. The codec stays 32-bit.
    on_gpu = _audio_tokenizer.device.type == "cuda"
    _model = AutoModelForCausalLM.from_pretrained(
        "saheedniyi/YarnGPT2b", torch_dtype=torch.float16 if on_gpu else "auto"
    ).to(_audio_tokenizer.device)
    _model.eval()
    tok = _audio_tokenizer.tokenizer
    if tok.pad_token_id is None:
        tok.pad_token = tok.eos_token


def _sentences(text: str) -> list[str]:
    """Split the reply into sentences on end punctuation."""
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s.strip()]


def _parts(sentence: str) -> list[str]:
    """One sentence, split into near-equal word runs only if it is long enough
    that the model would otherwise wander. A short sentence stays whole."""
    words = sentence.split()
    if len(words) <= _WORDS_PER_CHUNK:
        return [sentence] if words else []
    count = max(1, math.ceil(len(words) / _WORDS_PER_CHUNK))
    size = math.ceil(len(words) / count)
    return [" ".join(words[i : i + size]) for i in range(0, len(words), size)]


def _spoken_part(text: str) -> str:
    words = text.split()
    if len(words) <= settings.tts_max_words:
        return text
    cut = " ".join(words[: settings.tts_max_words])
    # End on a sentence if one finishes inside the limit.
    end = max(cut.rfind("."), cut.rfind("!"), cut.rfind("?"))
    return cut[: end + 1] if end > len(cut) // 2 else cut


def _wav(samples, sample_rate: int) -> bytes:
    import numpy as np  # type: ignore
    import soundfile as sf  # type: ignore

    buf = io.BytesIO()
    sf.write(buf, np.asarray(samples, dtype="float32"), sample_rate, format="WAV", subtype="PCM_16")
    return buf.getvalue()


def _tone() -> bytes:
    """A short beep, so the stub path still returns playable audio."""
    n = int(SAMPLE_RATE * 0.4)
    frames = b"".join(
        struct.pack("<h", int(8000 * math.sin(2 * math.pi * 440 * i / SAMPLE_RATE))) for i in range(n)
    )
    header = b"RIFF" + struct.pack("<I", 36 + len(frames)) + b"WAVEfmt " + struct.pack(
        "<IHHIIHH", 16, 1, 1, SAMPLE_RATE, SAMPLE_RATE * 2, 2, 16
    ) + b"data" + struct.pack("<I", len(frames))
    return header + frames


def synthesize(text: str, language: str = "en", voice: str | None = None) -> tuple[bytes, str]:
    """Return (wav_bytes, voice) for the text in the given language code."""
    if not settings.tts_enabled:
        raise TTSError("speech out is disabled (TTS_ENABLED=0)")
    lang = LANGUAGES.get(language, "english")
    speaker = voice or VOICES[lang]
    if settings.tts_stub:
        return _tone(), speaker
    spoken = _spoken_part(text)
    if not spoken.strip():
        raise TTSError("no text to speak")

    import torch  # type: ignore

    load()
    # Flatten every sentence's parts into one list for generation, but remember
    # which parts belong to which sentence so silence goes only between sentences.
    texts: list[str] = []
    bounds: list[tuple[int, int]] = []
    for sentence in _sentences(spoken):
        parts = _parts(sentence)
        if not parts:
            continue
        bounds.append((len(texts), len(texts) + len(parts)))
        texts.extend(parts)
    if not texts:
        raise TTSError("no text to speak")
    try:
        with _lock, torch.inference_mode():
            try:
                per_chunk = _generate_batch(texts, lang, speaker)
            except Exception as exc:
                log.warning("batched synthesis failed (%s); voicing one sentence at a time", exc)
                per_chunk = [_generate_one(t, lang, speaker) for t in texts]
            # Decode each chunk to its own waveform. Joining the waveforms with a
            # short edge taper and real silence (below) is what keeps the reply
            # smooth; concatenating the codes across separate generate() calls and
            # decoding them in one pass left a click at every seam.
            segments = [_decode(c) for c in per_chunk]
    except Exception as exc:  # the caller falls back to captions
        raise TTSError(f"synthesis failed: {exc}") from exc
    return _wav(_stitch(segments, bounds), SAMPLE_RATE), speaker


def _decode(codes: list[int]):
    """Audio codes -> a 1-D float32 waveform."""
    import numpy as np  # type: ignore

    audio = _audio_tokenizer.get_audio(codes)
    return np.asarray(audio.squeeze().float().cpu().numpy(), dtype="float32").reshape(-1)


def _fade_edges(seg, n: int):
    """Taper a segment to zero over its first and last n samples, so it joins the
    next segment without a step in amplitude (the source of the crackle)."""
    import numpy as np  # type: ignore

    n = min(n, seg.size // 2)
    if n <= 0:
        return seg
    ramp = np.linspace(0.0, 1.0, n, dtype="float32")
    seg = seg.copy()
    seg[:n] *= ramp
    seg[-n:] *= ramp[::-1]
    return seg


def _stitch(segments: list, bounds: list[tuple[int, int]]):
    """Join the decoded chunks: tapered edges everywhere, real silence between
    sentences, and nothing inserted between parts of the same sentence."""
    import numpy as np  # type: ignore

    fade = int(SAMPLE_RATE * _EDGE_FADE_SECONDS)
    gap = np.zeros(max(1, int(SAMPLE_RATE * _GAP_SECONDS)), dtype="float32")
    pieces: list = []
    for si, (lo, hi) in enumerate(bounds):
        if si and pieces:
            pieces.append(gap)
        for idx in range(lo, hi):
            seg = _fade_edges(segments[idx], fade)
            if seg.size:
                pieces.append(seg)
    if not pieces:
        return np.zeros(1, dtype="float32")
    return np.concatenate(pieces)


_GEN = dict(temperature=0.1, repetition_penalty=1.1, max_length=4000)


def _generate_one(text: str, lang: str, speaker: str) -> list[int]:
    """The model card's own path: one sentence per generate call."""
    prompt = _audio_tokenizer.create_prompt(text, lang=lang, speaker_name=speaker)
    out = _model.generate(input_ids=_audio_tokenizer.tokenize_prompt(prompt), **_GEN)
    return _audio_tokenizer.get_codes(out)


def _pad_id(tok) -> int:
    """A padding token that is not an end-of-speech token.

    Repetition penalty also counts padding, so padding with the stop token
    would make the shorter rows less willing to stop, and they ramble on.
    """
    stops = _model.generation_config.eos_token_id
    stops = set(stops if isinstance(stops, list) else [stops]) | {tok.eos_token_id}
    for candidate in ("<|endoftext|>", "<|text_sep|>", tok.pad_token):
        tid = tok.convert_tokens_to_ids(candidate) if candidate else None
        if isinstance(tid, int) and tid != tok.unk_token_id and tid not in stops:
            return tid
    return tok.pad_token_id


def _generate_batch(texts: list[str], lang: str, speaker: str) -> list[list[int]]:
    """All sentences in one generate call: they decode side by side, so a reply
    takes about as long as its longest sentence instead of the sum of them."""
    if len(texts) == 1:
        return [_generate_one(texts[0], lang, speaker)]
    tok = _audio_tokenizer.tokenizer
    prompts = [_audio_tokenizer.create_prompt(t, lang=lang, speaker_name=speaker) for t in texts]
    pad = _pad_id(tok)
    rows = [tok.encode(p, add_special_tokens=False) for p in prompts]
    width = max(len(r) for r in rows)

    import torch  # type: ignore

    ids = torch.tensor([[pad] * (width - len(r)) + r for r in rows], device=_audio_tokenizer.device)
    mask = torch.tensor([[0] * (width - len(r)) + [1] * len(r) for r in rows], device=_audio_tokenizer.device)
    out = _model.generate(input_ids=ids, attention_mask=mask, pad_token_id=pad, **_GEN)
    return [_audio_tokenizer.extract_integers(tok.decode(row[width:])) for row in out]


def loaded() -> bool:
    return _model is not None


def health() -> dict:
    return {
        "engine": "YarnGPT2b",
        "mode": "off" if not settings.tts_enabled else ("stub" if settings.tts_stub else "live"),
        "loaded": loaded(),
        "voices": VOICES,
    }
