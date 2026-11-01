# N-ATLaS Integration Evidence

**Project:** Loopital Doc on Nigeria's sovereign AI stack
**Competition host:** https://henholib.loopital.com (N-ATLaS)
**Control host:** https://loopital.com (Gemini, unchanged)
**Captured:** 2026-10-12, from the live production deployment

This file documents how the artefact integrates with N-ATLaS and gives
verifiable artefacts a reviewer can reproduce. Every command below was run
against the live system; outputs are pasted verbatim.

---

## 1. How N-ATLaS is wired in

One codebase, one database, two brains selected at the proxy by hostname. The
brain is chosen at deploy time by a single operator variable and is never a user
choice.

| Primitive | Provider on the sovereign host | Where in the code |
|-----------|-------------------------------|-------------------|
| Language (understand + answer) | NCAIR1/N-ATLaS over OpenAI-compatible `/v1/chat/completions` | `apps/api/src/doc/ai-stack.ts`, `doc/llm.client.ts` |
| Speech to text + language id | Official NCAIR / N-ATLaS ASR service (Awarri API) | `apps/api/src/doc/ncair/` |
| Speech out (no NCAIR TTS exists) | YarnGPT2b, Apache 2.0, Nigerian accented | `deploy/yarngpt-endpoint/handler.py` |

N-ATLaS performs all understanding and reply generation. The voice service wraps
the text brain rather than calling the model directly, so clinical-safety checks
cannot be bypassed on either stack.

The standalone Track 02 server in this folder (`naic/server/`) is the same
integration in isolated form: `natlas_client.py` calls the N-ATLaS chat
endpoint, `asr.py` handles NCAIR speech to text, `config.py` reads the endpoint
from `.env`.

---

## 2. The sovereign host is running N-ATLaS, not Gemini (proof)

`DOC_AI_STACK=ncair` is set on the process that serves `/api` for the
competition host:

```
$ pm2 env <henholib-api-ncair>
DOC_AI_STACK: ncair
API_PORT: 4001
```

Boot log line from that process confirming the sovereign path is active:

```
[Nest] [OTP] NCAIR deployment - phone OTP step-up disabled (password-only sign-in)
```

Both API processes are healthy:

```
$ curl http://127.0.0.1:4001/api/health   # N-ATLaS host
{"status":"ok","service":"henholib-api","providers":{"email":{"live":true},
 "payments":{"live":true},"sms":{"live":true},"turn":{"live":true,"policy":"all"}}}

$ curl http://127.0.0.1:4000/api/health   # Gemini host
{"status":"ok","service":"henholib-api","providers":{"email":{"live":true},
 "payments":{"live":true},"sms":{"live":true},"turn":{"live":true,"policy":"all"}}}
```

---

## 3. No hidden foreign-model fallback (public-internet proof)

Run from the open internet, the Gemini live-voice endpoint is not even exposed on
the sovereign host, while it exists (needs auth) on the Gemini host. A reviewer
can confirm there is no silent fallback to a non-Nigerian model:

```
-- websocket upgrade to /api/portal/doc/live --
  loopital.com               HTTP/1.1 401 Unauthorized   (route present, auth required)
  henholib.loopital.com      HTTP/1.1 404 Not Found       (route not exposed at all)
```

Defense in depth: even reaching that handler internally on the sovereign process
returns `503 "Live voice is not available on this deployment"`, so the block is
in the application, not only at the proxy.

Both hosts serve the same pages, proving one shared frontend over two brains:

```
ROUTE                 GEMINI  NCAIR
/                     200     200
/academy              200     200
/hospitals            200     200
/portal               200     200
/emergency-services   200     200
/nope-404             404     404
```

The competition host is also walled off from search indexing so it cannot be
confused with the public product:

```
henholib.loopital.com  x-robots-tag: noindex, nofollow
                       robots.txt: User-agent: *  Disallow: /
loopital.com           robots.txt: User-Agent: *  Allow: /  Disallow: /portal
```

---

## 4. API call samples

```
POST /api/portal/auth/phone-login   (bad credentials)   -> 401   (clean auth, no crash)
GET  /api/portal/doc/capabilities   (no token)          -> 401 {"message":"Missing bearer token"}
GET  /api/portal/doc/ncair/voice    (GET on POST route)  -> 404
GET  /api/public/facilities/map-config                   -> 200
```

The N-ATLaS voice turn is `POST /api/portal/doc/ncair/voice` (rate limited,
auth guarded). It accepts base64 16 kHz PCM audio and returns the transcript,
the N-ATLaS reply text, and synthesized Nigerian-voice audio.

---

## 5. Repeatable scripts a reviewer can run

- `verify.sh` (public differentiation, read-only) produced every public output above.
- `naic/server/natlas_client.py` is the minimal N-ATLaS chat client.
- `naic/server/tools/make_evidence.py` logs each real interaction to an evidence file.

---

## Honest status

The integration is built, deployed, and provably sovereign. N-ATLaS answering
live at scale depends on the hosted inference endpoint being online; until then
Doc on the sovereign host answers with its rule-based clinical fallback, and the
voice button states it cannot speak yet. Nothing above is mocked: the host, the
database, and the routing are the live production system.
