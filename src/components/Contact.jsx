import { useState } from "react";
import { useI18n } from "../i18n";
import SectionHeading from "./SectionHeading";

const EMAIL = "thiago.feitosa.alves@hotmail.com";
const LINKEDIN = "https://www.linkedin.com/in/thiago-alves-4b4a0a203/";
const GITHUB = "https://github.com/ThiagoAlvesFeitosa/";

export default function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      setCopied(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="relative py-24 sm:py-32 border-t border-zinc-900">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading tag={t.contact.tag} title={t.contact.title} />

        <div className="term">
          <div className="term-header">
            <div className="flex items-center gap-1.5 no-select">
              <span className="term-dot bg-[#FF5F57]" />
              <span className="term-dot bg-[#FEBC2E]" />
              <span className="term-dot bg-[#28C840]" />
            </div>
            <div className="ml-3 font-mono text-xs text-zinc-500">contact.sh</div>
          </div>

          <div className="p-8 sm:p-10">
            <div className="font-mono text-sm text-zinc-400 mb-2">
              <span className="text-emerald-400">thiago@portfolio</span>
              <span className="text-zinc-600">:</span>
              <span className="text-blue-400">~</span>$ ./contact.sh
            </div>

            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-3 mb-3 font-mono">
              {t.contact.heading}
            </h3>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              {t.contact.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a
                data-testid="contact-mailto-btn"
                href={`mailto:${EMAIL}?subject=Oportunidade%20de%20trabalho`}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-mono font-semibold text-sm transition-all hover:-translate-y-0.5 glow-emerald"
              >
                <span>→ {t.contact.mailBtn}</span>
              </a>
              <button
                data-testid="contact-copy-email-btn"
                onClick={copy}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-zinc-800 hover:border-emerald-500/60 bg-zinc-950/60 text-zinc-200 hover:text-white font-mono text-sm transition-all"
              >
                <span className="text-zinc-500">$</span>
                <span>{copied ? t.contact.copied : t.contact.copyBtn}</span>
                <span className={`font-mono ${copied ? "text-emerald-400" : "text-zinc-500"}`}>
                  {copied ? "✓" : EMAIL}
                </span>
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 font-mono text-sm">
              <ContactCard
                testId="contact-email-link"
                label="email"
                href={`mailto:${EMAIL}`}
                value={EMAIL}
                color="emerald"
              />
              <ContactCard
                testId="contact-linkedin-link"
                label="linkedin"
                href={LINKEDIN}
                value="/in/thiago-alves"
                color="blue"
                external
              />
              <ContactCard
                testId="contact-github-link"
                label="github"
                href={GITHUB}
                value="@ThiagoAlvesFeitosa"
                color="amber"
                external
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ testId, label, value, href, color, external }) {
  const colorClasses = {
    emerald: "hover:border-emerald-500/40 hover:text-emerald-300",
    blue: "hover:border-blue-500/40 hover:text-blue-300",
    amber: "hover:border-amber-500/40 hover:text-amber-300",
  };
  return (
    <a
      data-testid={testId}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group flex flex-col gap-1 p-4 rounded-md border border-zinc-800 bg-zinc-950/40 text-zinc-300 transition-all hover:-translate-y-0.5 ${colorClasses[color]}`}
    >
      <span className="text-zinc-500 text-xs">// {label}</span>
      <span className="truncate">{value}</span>
    </a>
  );
}
