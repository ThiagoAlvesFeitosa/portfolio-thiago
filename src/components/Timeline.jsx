import { useI18n } from "../i18n";
import SectionHeading from "./SectionHeading";

const typeStyles = {
  edu: { label: "feat(edu)", color: "text-blue-300", dot: "bg-blue-400", ring: "ring-blue-500/30" },
  work: { label: "feat(work)", color: "text-amber-300", dot: "bg-amber-400", ring: "ring-amber-500/30" },
  build: { label: "feat(build)", color: "text-emerald-300", dot: "bg-emerald-400", ring: "ring-emerald-500/30" },
};

export default function Timeline() {
  const { t } = useI18n();

  return (
    <section id="experience" data-testid="timeline-section" className="relative py-24 sm:py-32 border-t border-zinc-900">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading tag={t.timeline.tag} title={t.timeline.title} subtitle={t.timeline.subtitle} />

        <div className="relative pl-6 sm:pl-10">
          {/* vertical line */}
          <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/40 via-zinc-800 to-transparent" />

          <ol className="space-y-8">
            {t.timeline.items.map((item, idx) => {
              const s = typeStyles[item.type];
              return (
                <li key={idx} data-testid={`timeline-item-${idx}`} className="relative">
                  {/* Node */}
                  <div className={`absolute -left-[26px] sm:-left-[34px] top-2 w-4 h-4 rounded-full ${s.dot} ring-4 ${s.ring}`} />

                  <div className="term hover:border-emerald-500/40 transition-colors">
                    <div className="term-header">
                      <div className="flex items-center gap-1.5 no-select">
                        <span className="term-dot bg-[#FF5F57]" />
                        <span className="term-dot bg-[#FEBC2E]" />
                        <span className="term-dot bg-[#28C840]" />
                      </div>
                      <div className="ml-3 font-mono text-xs text-zinc-500 flex items-center gap-3">
                        <span>commit</span>
                        <span className="text-zinc-400">{item.hash}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="font-mono text-xs flex flex-wrap items-center gap-3 mb-3">
                        <span className={s.color}>{s.label}</span>
                        <span className="text-zinc-600">·</span>
                        <span className="text-zinc-500">{item.when}</span>
                      </div>
                      <h3 className="font-mono text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                      <div className="font-mono text-sm text-zinc-500 mb-3">{item.where}</div>
                      <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
