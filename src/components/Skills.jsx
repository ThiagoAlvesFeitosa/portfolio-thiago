import { useI18n } from "../i18n";
import SectionHeading from "./SectionHeading";

const SKILL_GROUPS = [
  {
    key: "languages",
    color: "amber",
    items: ["Java", "Python", "JavaScript", "TypeScript", "Kotlin", "Dart", "PHP", "SQL"],
  },
  {
    key: "frontend",
    color: "blue",
    items: ["React", "Vue", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    key: "backend",
    color: "emerald",
    items: ["Node.js", "Spring Boot", "Django", "Express", "REST APIs", "GraphQL"],
  },
  {
    key: "mobile",
    color: "pink",
    items: ["Flutter", "Android Studio", "Kotlin", "Firebase"],
  },
  {
    key: "data",
    color: "cyan",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Docker", "Linux", "Git"],
  },
  {
    key: "concepts",
    color: "amber",
    items: [
      "Microservices Architecture",
      "Realtime Systems",
      "Distributed Systems",
      "Agile Development",
      "Scrum / Kanban / LEAN",
      "Clean Code",
    ],
  },
];

const colorMap = {
  amber: { text: "text-amber-300", border: "hover:border-amber-500/40", dot: "bg-amber-400" },
  blue: { text: "text-blue-300", border: "hover:border-blue-500/40", dot: "bg-blue-400" },
  emerald: { text: "text-emerald-300", border: "hover:border-emerald-500/40", dot: "bg-emerald-400" },
  pink: { text: "text-pink-300", border: "hover:border-pink-500/40", dot: "bg-pink-400" },
  cyan: { text: "text-cyan-300", border: "hover:border-cyan-500/40", dot: "bg-cyan-400" },
};

export default function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" data-testid="skills-section" className="relative py-24 sm:py-32 border-t border-zinc-900">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading tag={t.skills.tag} title={t.skills.title} subtitle={t.skills.subtitle} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SKILL_GROUPS.map((group) => {
            const c = colorMap[group.color];
            return (
              <div
                key={group.key}
                data-testid={`skill-group-${group.key}`}
                className={`group term transition-all duration-300 hover:-translate-y-1 ${c.border}`}
              >
                <div className="term-header">
                  <div className="flex items-center gap-1.5 no-select">
                    <span className={`term-dot ${c.dot}`} />
                    <span className="term-dot bg-zinc-700" />
                    <span className="term-dot bg-zinc-700" />
                  </div>
                  <div className="ml-3 font-mono text-xs text-zinc-500">{group.key}.ts</div>
                </div>
                <pre className="p-5 font-mono text-[13px] sm:text-sm leading-7 overflow-x-auto">
<span className="text-pink-400">const </span>
<span className="text-white">{group.key.replace(/[^a-zA-Z]/g, "_")}</span>
<span className="text-zinc-500"> = [</span>
{"\n"}
{group.items.map((item, i) => (
  <span key={i}>
    {"  "}<span className={c.text}>"{item}"</span>
    <span className="text-zinc-500">{i < group.items.length - 1 ? "," : ""}</span>{"\n"}
  </span>
))}
<span className="text-zinc-500">];</span>
                </pre>
                <div className="px-5 pb-4 -mt-1 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  // {t.skills.groups[group.key]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
