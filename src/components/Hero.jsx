import { useI18n } from "../i18n";
import { useEffect, useState } from "react";

const TerminalDots = () => (
  <div className="flex items-center gap-1.5 no-select">
    <span className="term-dot bg-[#FF5F57]" />
    <span className="term-dot bg-[#FEBC2E]" />
    <span className="term-dot bg-[#28C840]" />
  </div>
);

export default function Hero() {
  const { t } = useI18n();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [];
    [400, 1000, 1900, 2800, 3600].forEach((delay, i) => {
      timers.push(setTimeout(() => setStep((prev) => Math.max(prev, i + 1)), delay));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section id="home" data-testid="hero-section" className="relative pt-32 sm:pt-36 pb-20 sm:pb-28">
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-70 pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* status pill */}
        <div className="flex justify-center mb-8 fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 font-mono text-xs text-emerald-300">
            <span className="relative inline-flex">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
            </span>
            {t.hero.status}
          </div>
        </div>

        {/* Terminal */}
        <div className="term glow-emerald-soft fade-up" style={{ animationDelay: "120ms" }}>
          <div className="term-header">
            <TerminalDots />
            <div className="ml-3 font-mono text-xs text-zinc-500">thiago@portfolio: ~</div>
            <div className="ml-auto font-mono text-[10px] text-zinc-600 hidden sm:block">— zsh — 96x24</div>
          </div>

          <div className="p-6 sm:p-10 font-mono text-sm sm:text-base leading-relaxed">
            {/* whoami */}
            <Line prompt>
              <span className="text-zinc-300">{t.hero.cmdWhoami}</span>
            </Line>
            {step >= 1 && (
              <h1 className="mt-2 mb-6 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white fade-up">
                {t.hero.whoami}
              </h1>
            )}

            {/* role */}
            {step >= 1 && (
              <Line prompt>
                <span className="text-zinc-300">{t.hero.cmdRole}</span>
              </Line>
            )}
            {step >= 2 && (
              <p className="mt-2 mb-6 text-amber-300/90 fade-up">{t.hero.role}</p>
            )}

            {/* mission */}
            {step >= 2 && (
              <Line prompt>
                <span className="text-zinc-300">{t.hero.cmdMission}</span>
              </Line>
            )}
            {step >= 3 && (
              <ul className="mt-2 mb-6 space-y-1.5 fade-up">
                {t.hero.missionLines.map((line, i) => (
                  <li key={i} className="text-zinc-400">
                    <span className="text-emerald-400 mr-2">›</span>
                    {line}
                  </li>
                ))}
              </ul>
            )}

            {/* stack */}
            {step >= 3 && (
              <Line prompt>
                <span className="text-zinc-300">{t.hero.cmdStack}</span>
              </Line>
            )}
            {step >= 4 && (
              <p className="mt-2 mb-2 text-blue-300/90 break-words fade-up">{t.hero.stack}</p>
            )}

            {step >= 4 && (
              <div className="mt-6 flex items-center">
                <span className="text-emerald-400">{">"}</span>
                <span className="ml-2 inline-block w-2.5 h-5 bg-emerald-400 blink align-middle" />
              </div>
            )}
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 fade-up" style={{ animationDelay: "240ms" }}>
          <a
            data-testid="hero-hire-cta"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-mono font-semibold text-sm transition-all hover:-translate-y-0.5 glow-emerald"
          >
            <span>{t.hero.ctaHire}</span>
            <span className="opacity-70 group-hover:translate-x-0.5 transition-transform">→</span>
          </a>
          <a
            data-testid="hero-projects-cta"
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-zinc-800 hover:border-emerald-500/60 bg-zinc-950/60 text-zinc-200 hover:text-white font-mono font-semibold text-sm transition-all hover:-translate-y-0.5"
          >
            <span>{t.hero.ctaProjects}</span>
            <span className="opacity-70">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Line({ children, prompt }) {
  return (
    <div className="flex items-baseline gap-2">
      {prompt && (
        <span className="text-emerald-400 select-none">
          thiago@portfolio<span className="text-zinc-600">:</span>
          <span className="text-blue-400">~</span>$
        </span>
      )}
      <span className="text-white">{children}</span>
    </div>
  );
}
