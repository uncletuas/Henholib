
import { useEffect, useState } from "react";

/**
 * The last word of the hero, typed and deleted in turn: "healthcare", then each kind of
 * organisation Loopital OS is for.
 *
 * - The server renders the first word in full, so the headline reads correctly before
 *   any script runs, to search engines and to screen readers.
 * - Screen readers hear the full sentence once (`aria-label` on the heading's word
 *   group), not a stream of letters.
 * - Under prefers-reduced-motion the word stays put.
 * - The word sits on a line of its own with no wrapping, so typing never reflows the
 *   lines above or the content below.
 */
export function TypedWord({ words, className }: { words: string[]; className?: string }) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let i = 0;
    let shown = words[0]!.length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const word = words[i]!;
      if (!deleting) {
        if (shown < word.length) {
          shown++;
          setText(word.slice(0, shown));
          timer = setTimeout(step, 70 + Math.random() * 50);
          return;
        }
        deleting = true;
        timer = setTimeout(step, 2200); // hold the finished word
        return;
      }
      if (shown > 0) {
        shown--;
        setText(word.slice(0, shown));
        timer = setTimeout(step, 38);
        return;
      }
      deleting = false;
      i = (i + 1) % words.length;
      timer = setTimeout(step, 260);
    };

    timer = setTimeout(step, 2600); // let the first word be read
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className={className}>
      <span aria-hidden="true">
        <span style={{ color: "var(--mint)" }}>{text}</span>
        <span className="os-caret" />
      </span>
      <span className="sr-only">{words[0]}</span>
    </span>
  );
}
