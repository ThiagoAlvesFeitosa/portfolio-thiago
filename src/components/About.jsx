import { useI18n } from "../i18n";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { t } = useI18n();
  return (
    <section id="about" data-testid="about-section" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading tag={t.about.tag} title={t.about.title} />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* README */}
          <div className="lg:col-span-3">
            <div className="term">
              <div className="term-header">
                <div className="flex items-center gap-1.5 no-select">
                  <span className="term-dot bg-[#FF5F57]" />
                  <span className="term-dot bg-[#FEBC2E]" />
                  <span className="term-dot bg-[#28C840]" />
                </div>
                <div className="ml-3 font-mono text-xs text-zinc-500">README.md</div>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-mono text-2xl sm:text-3xl font-bold text-white mb-5">
                  # {t.about.heading}
                </h3>
                <div className="space-y-4 text-zinc-300 leading-relaxed">
                  {t.about.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Aside: stats + avatar */}
          <aside className="lg:col-span-2 space-y-6">
            {/* Avatar */}
            <div className="term">
              <div className="term-header">
                <div className="flex items-center gap-1.5 no-select">
                  <span className="term-dot bg-[#FF5F57]" />
                  <span className="term-dot bg-[#FEBC2E]" />
                  <span className="term-dot bg-[#28C840]" />
                </div>
                <div className="ml-3 font-mono text-xs text-zinc-500">profile.jpg</div>
              </div>
              <div className="p-6 flex items-center gap-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-emerald-500 via-emerald-400 to-cyan-400 flex items-center justify-center font-mono font-extrabold text-2xl text-zinc-950 shadow-lg shadow-emerald-500/30">
                    TAF
                  </div>
                  <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-zinc-900" />
                </div>
                <div className="font-mono text-sm">
                  <div className="text-white font-semibold">Thiago A. Feitosa</div>
                  <div className="text-zinc-500">@ThiagoAlvesFeitosa</div>
                  <div className="text-emerald-400 mt-1 text-xs">// open_to_work</div>
                </div>
              </div>
            </div>

            {/* stats.json */}
            <div className="term">
              <div className="term-header">
                <div className="flex items-center gap-1.5 no-select">
                  <span className="term-dot bg-[#FF5F57]" />
                  <span className="term-dot bg-[#FEBC2E]" />
                  <span className="term-dot bg-[#28C840]" />
                </div>
                <div className="ml-3 font-mono text-xs text-zinc-500">{t.about.asideTitle}</div>
              </div>
              <pre className="p-6 font-mono text-sm leading-7 text-zinc-300 overflow-x-auto">
<span className="text-zinc-500">{"{"}</span>{"\n"}
{t.about.meta.map((m, i) => (
  <span key={i}>
    {"  "}<span className="text-emerald-400">"{m.k}"</span><span className="text-zinc-500">: </span>
    <span className="text-amber-300">"{m.v}"</span>{i < t.about.meta.length - 1 ? "," : ""}{"\n"}
  </span>
))}
<span className="text-zinc-500">{"}"}</span>
              </pre>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
