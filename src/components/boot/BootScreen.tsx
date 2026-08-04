import { useEffect, useRef, useState } from "react";
import { asciiBanner } from "./asciiName";

const BANNER = asciiBanner("DANIAL AFIQ");

const BOOT_LINES = [
  "> danial-afiq-portfolio@1.0.0 start",
  "> vite",
  "",
  "  VITE v7.3  ready in 312 ms",
  "  ➜  Local:   http://localhost:5173/",
  "  ➜  mounting portfolio …",
  "  ✓ ready",
];

const ACCEPTED = ["", "npm run start", "npm start", "start", "run", "npm run dev"];

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Phase = "await" | "booting" | "done";

export function BootScreen({
  onReady,
  onClosed,
}: {
  onReady: () => void;
  onClosed: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("await");
  const [input, setInput] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [shown, setShown] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (phase === "await") inputRef.current?.focus();
  }, [phase]);

  useEffect(() => {
    if (phase !== "booting") return;
    if (prefersReducedMotion) {
      setShown(BOOT_LINES.length);
      const timeout = setTimeout(finish, 300);
      return () => clearTimeout(timeout);
    }
    if (shown < BOOT_LINES.length) {
      const timeout = setTimeout(() => setShown((current) => current + 1), 160);
      return () => clearTimeout(timeout);
    }
    const timeout = setTimeout(finish, 500);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, shown]);

  function finish() {
    setPhase("done");
    onReady();
    setTimeout(onClosed, 450);
  }

  function run(event?: React.FormEvent) {
    event?.preventDefault();
    const command = input.trim().toLowerCase();
    if (!ACCEPTED.includes(command)) {
      setErrors((current) => [...current, `bash: ${input.trim()}: command not found`]);
      setInput("");
      return;
    }
    setPhase("booting");
  }

  return (
    <div
      onClick={() => phase === "await" && inputRef.current?.focus()}
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-bg px-4 transition-opacity duration-500 ${
        phase === "done" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="scanlines pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(52,211,153,0.08),transparent_55%)]" />

      {phase === "await" && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onReady();
            onClosed();
          }}
          className="font-mono absolute right-4 top-4 text-xs text-ink-mute transition-colors hover:text-accent"
        >
          skip intro →
        </button>
      )}

      <div className="relative w-full max-w-2xl">
        <div className="boot-fade-up mx-auto rounded-xl border border-line bg-surface/80 p-5 shadow-xl backdrop-blur">
          <div className="mb-4 flex items-center gap-1.5 border-b border-line pb-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
            <span className="font-mono ml-2 text-[0.7rem] text-ink-mute">danial@portfolio: bash</span>
          </div>

          <pre
            aria-label="Danial Afiq"
            style={{
              fontFamily:
                'ui-monospace, "Cascadia Mono", "Cascadia Code", Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace',
              lineHeight: 1,
            }}
            className="select-none overflow-hidden whitespace-pre tracking-normal text-accent text-[6px] sm:text-[10px] md:text-[12px]"
          >
            {BANNER}
          </pre>
          <p className="font-mono mt-2 mb-4 border-b border-line pb-4 text-[0.72rem] text-ink-mute">
            // computer science student · software + security
          </p>

          <div className="font-mono space-y-1 text-[0.82rem] leading-relaxed">
            {phase === "await" ? (
              <>
                <p className="text-ink-mute">Start the local portfolio.</p>
                {errors.map((error, index) => (
                  <p key={index} className="text-[#fb7185]">
                    {error}
                  </p>
                ))}
                <form onSubmit={run} className="flex min-w-0 items-center gap-2 pt-1">
                  <span className="text-accent">danial@portfolio</span>
                  <span className="-ml-1 text-ink-mute">:~$</span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="npm run start"
                    spellCheck={false}
                    autoComplete="off"
                    autoCapitalize="off"
                    aria-label="Type a command to launch the portfolio"
                    className="min-w-0 flex-1 bg-transparent text-ink caret-accent outline-none placeholder:text-ink-mute"
                  />
                </form>
                <p className="pt-2 text-[0.72rem] text-ink-mute">
                  type <span className="text-accent">npm run start</span> and press Enter
                  <span className="px-2">·</span>or just press Enter
                </p>
              </>
            ) : (
              <>
                <p className="text-ink-soft">
                  <span className="text-accent">danial@portfolio</span>
                  <span className="text-ink-mute">:~$</span> npm run start
                </p>
                {BOOT_LINES.slice(0, shown).map((line, index) => (
                  <p key={index} className="boot-fade-up text-ink-soft">
                    {line || " "}
                  </p>
                ))}
                {shown >= BOOT_LINES.length && (
                  <p className="text-accent">
                    launching <span className="caret">&nbsp;</span>
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
