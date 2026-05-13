import { useI18n } from "../i18n";
import SectionHeading from "./SectionHeading";

const PROJECTS = [
  {
    id: "smarthas",
    year: "2025",
    stack: ["Kotlin", "Android Studio", "REST APIs", "IoT"],
    accent: "from-emerald-500/30 via-emerald-500/10 to-transparent",
    dotColor: "bg-emerald-400",
    snippet: `class SmartHAS {\n  fun arm() = sensors.lockAll()\n  fun alert(s: Sensor) =\n    notify(s.zone)\n}`,
    github: "https://github.com/ThiagoAlvesFeitosa/",
  },
  {
    id: "seca",
    year: "2025",
    stack: ["Dart", "Flutter", "Firebase", "REST APIs"],
    accent: "from-blue-500/30 via-blue-500/10 to-transparent",
    dotColor: "bg-blue-400",
    snippet: `Future<SoilData> read() async {\n  final s = await api.get();\n  return SoilData.from(s);\n}`,
    github: "https://github.com/ThiagoAlvesFeitosa/",
  },
  {
    id: "petshop",
    year: "2024",
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    accent: "from-amber-500/30 via-amber-500/10 to-transparent",
    dotColor: "bg-amber-400",
    snippet: `@RestController\npublic class PetCtrl {\n  @PostMapping("/book")\n  Booking book(...) {...}\n}`,
    github: "https://github.com/ThiagoAlvesFeitosa/",
  },
  {
    id: "godigital",
    year: "2024",
    stack: ["Python", "Django", "PostgreSQL", "Docker"],
    accent: "from-pink-500/30 via-pink-500/10 to-transparent",
    dotColor: "bg-pink-400",
    snippet: `def dashboard(request):\n  data = Insight.objects.all()\n  return render(...)`,
    github: "https://github.com/ThiagoAlvesFeitosa/",
  },
  {
    id: "energia",
    year: "2024",
    stack: ["Java", "Spring Boot", "React", "Charts"],
    accent: "from-cyan-500/30 via-cyan-500/10 to-transparent",
    dotColor: "bg-cyan-400",
    snippet: `function useUsage() {\n  return useSWR('/api/usage',\n    fetcher);\n}`,
    github: "https://github.com/ThiagoAlvesFeitosa/",
  },
  {
    id: "techteste",
    year: "2023",
    stack: ["Java", "Spring Boot", "React", "ODS API"],
    accent: "from-emerald-500/30 via-emerald-500/10 to-transparent",
    dotColor: "bg-emerald-400",
    snippet: `const goals = sdg.filter(\n  g => g.country === 'BR'\n);`,
    github: "https://github.com/ThiagoAlvesFeitosa/",
  },
];

export default function Projects() {
  const { t } = useI18n();

  return (
    <section id="projects" data-testid="projects-section" className="relative py-24 sm:py-32 border-t border-zinc-900">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading tag={t.projects.tag} title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {PROJECTS.map((p) => {
            const meta = t.projects.items[p.id];
            return (
              <article
                key={p.id}
                data-testid={`project-card-${p.id}`}
                className="group term transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
              >
                {/* Thumbnail */}
                <div className="relative h-44 sm:h-52 overflow-hidden border-b border-zinc-900">
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.accent}`} />
                  <div className="absolute inset-0 bg-grid opacity-50" />
                  <pre className="absolute inset-0 p-5 font-mono text-[11px] sm:text-xs leading-5 text-zinc-300/90 whitespace-pre-wrap">{p.snippet}</pre>
                  <div className="absolute top-3 right-3 flex items-center gap-2 font-mono text-[10px] text-zinc-300/80 px-2 py-1 rounded-md bg-black/40 border border-white/5">
                    <span className={`w-1.5 h-1.5 rounded-full ${p.dotColor}`} />
                    {p.year}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <h3 className="font-mono text-xl font-bold text-white mb-2">{meta.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">{meta.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[11px] px-2 py-0.5 rounded border border-zinc-800 bg-zinc-950 text-zinc-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-zinc-500">
                      <span className="text-emerald-400">{t.projects.role}</span>: {meta.role}
                    </span>
                    <a
                      data-testid={`project-link-${p.id}`}
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-emerald-400 transition-colors"
                    >
                      <span>{t.projects.viewCode}</span>
                      <span className="opacity-70 group-hover:translate-x-0.5 transition-transform">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
