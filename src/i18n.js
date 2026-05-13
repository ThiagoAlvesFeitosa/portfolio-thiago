import { createContext, useContext, useState, useCallback, useMemo } from "react";

const translations = {
  pt: {
    nav: {
      home: "~/home",
      about: "~/about",
      skills: "~/skills",
      projects: "~/projects",
      experience: "~/experience",
      contact: "~/contact",
      resume: "resume.pdf",
    },
    hero: {
      cmdWhoami: "whoami",
      whoami: "Thiago Alves Feitosa",
      cmdRole: "cat role.txt",
      role: "Desenvolvedor Full-Stack · Estudante de Sistemas de Informação",
      cmdMission: "cat mission.md",
      missionLines: [
        "Buscando minha primeira oportunidade como programador.",
        "Esforçado, dedicado e apaixonado por construir software.",
        "Já desenvolvi sistemas inteiros do zero — sozinho.",
        "Pronto para somar em um time real.",
      ],
      cmdStack: "ls ~/stack",
      stack: "java/  python/  react/  vue/  node/  spring-boot/  django/  flutter/  docker/  mysql/  postgres/  mongo/",
      ctaHire: "$ contratar_thiago.sh",
      ctaProjects: "$ ver_projetos.sh",
      status: "disponível para trabalhar",
    },
    about: {
      tag: "// sobre",
      title: "README.md",
      heading: "Olá, eu sou o Thiago.",
      paragraphs: [
        "Sou estudante de Sistemas de Informação na FIAP, atualmente no último ano. Embora ainda não tenha conquistado meu primeiro emprego como programador, isso não me impediu de codar — pelo contrário, me empurrou para construir cada vez mais.",
        "Já desenvolvi sistemas inteiros sozinho: aplicativos mobile com Kotlin e Flutter, plataformas web full-stack com Spring Boot, Django, ReactJS e Vue, integrações com Firebase, APIs REST e bancos MySQL/PostgreSQL.",
        "Trabalho confortável com metodologias ágeis (Scrum, Kanban, LEAN) e me interesso por arquiteturas distribuídas, microsserviços e sistemas em tempo real. Acredito que o esforço e a curiosidade fecham qualquer gap de experiência — e estou pronto pra provar isso no time certo.",
      ],
      meta: [
        { k: "location", v: "Marília, SP — Brasil" },
        { k: "education", v: "FIAP · Sistemas de Informação (2026)" },
        { k: "languages", v: "Português · English (Advanced) · 日本語 (Basic)" },
        { k: "status", v: "open_to_work = true" },
      ],
      asideTitle: "stats.json",
    },
    skills: {
      tag: "// skills",
      title: "tech_stack.ts",
      subtitle: "Linguagens, frameworks e conceitos com os quais já trabalhei.",
      groups: {
        languages: "languages",
        frontend: "frontend",
        backend: "backend",
        mobile: "mobile",
        data: "data & cloud",
        concepts: "concepts",
      },
    },
    projects: {
      tag: "// projects",
      title: "projects/",
      subtitle: "Sistemas que construí — alguns sozinho, do zero.",
      viewCode: "ver código",
      stack: "stack",
      role: "papel",
      year: "ano",
      items: {
        smarthas: {
          title: "SmartHAS",
          desc: "Aplicativo IoT para segurança residencial com integração de sensores, automação e notificações inteligentes em tempo real.",
          role: "Mobile Developer (solo)",
        },
        seca: {
          title: "SECA — Global Solution 4",
          desc: "App mobile multiplataforma para análise de solo e clima, coleta e análise de dados ambientais em tempo real.",
          role: "Full-stack Mobile",
        },
        petshop: {
          title: "Petshop Management — Global Solution 3",
          desc: "Plataforma web para gestão de clientes, pets, agendamentos e operações financeiras com backend Spring Boot e front em React.",
          role: "Full-stack Developer",
        },
        godigital: {
          title: "GoDigital Code",
          desc: "Sistema web para gestão empresarial focado em facilitar a transformação digital de pequenos negócios.",
          role: "Backend Developer",
        },
        energia: {
          title: "Energia Sustentável — Global Solution 2",
          desc: "Solução para gestão e análise de dados de consumo de energias renováveis com dashboard interativo.",
          role: "Full-stack Developer",
        },
        techteste: {
          title: "TECH TESTE — Desafios Contemporâneos",
          desc: "Aplicação web para análise de dados relacionados aos Objetivos de Desenvolvimento Sustentável (ODS).",
          role: "Full-stack Developer",
        },
      },
    },
    timeline: {
      tag: "// timeline",
      title: "git log --career",
      subtitle: "Histórico profissional e acadêmico.",
      items: [
        {
          type: "edu",
          hash: "a1f93c2",
          when: "2022 — 2026",
          title: "Bacharelado em Sistemas de Informação",
          where: "FIAP · São Paulo, Brasil",
          desc: "Foco em engenharia de software, arquitetura de sistemas distribuídos e desenvolvimento ágil.",
        },
        {
          type: "work",
          hash: "7c2e1b0",
          when: "06/2022 — 01/2023",
          title: "Estagiário de Suporte e Infraestrutura",
          where: "Marília, SP",
          desc: "Administração de Active Directory, GPOs e servidores de arquivos. Automação de tarefas com scripts. Participação em projetos de reestruturação de infraestrutura usando LEAN e Kanban.",
        },
        {
          type: "build",
          hash: "d4e8a91",
          when: "2023 — agora",
          title: "Construindo, codando, aprendendo",
          where: "Projetos acadêmicos & pessoais",
          desc: "Seis sistemas full-stack entregues. Java, Spring, React, Vue, Node, Flutter, Django, MySQL, Docker — tudo na prática.",
        },
      ],
    },
    contact: {
      tag: "// contact",
      title: "let's_work.sh",
      heading: "Vamos construir algo juntos.",
      subtitle: "Estou abertamente buscando meu primeiro emprego como programador. Se você está contratando — ou só quer trocar uma ideia — manda mensagem.",
      mailBtn: "enviar e-mail",
      copyBtn: "copiar e-mail",
      copied: "copiado!",
    },
    footer: {
      built: "Construído com React + Tailwind. Hospedado na Vercel.",
      year: new Date().getFullYear(),
    },
  },
  en: {
    nav: {
      home: "~/home",
      about: "~/about",
      skills: "~/skills",
      projects: "~/projects",
      experience: "~/experience",
      contact: "~/contact",
      resume: "resume.pdf",
    },
    hero: {
      cmdWhoami: "whoami",
      whoami: "Thiago Alves Feitosa",
      cmdRole: "cat role.txt",
      role: "Full-Stack Developer · Information Systems Student",
      cmdMission: "cat mission.md",
      missionLines: [
        "Looking for my first opportunity as a developer.",
        "Hardworking, dedicated, and passionate about shipping software.",
        "Already built entire systems from scratch — solo.",
        "Ready to add real value to a real team.",
      ],
      cmdStack: "ls ~/stack",
      stack: "java/  python/  react/  vue/  node/  spring-boot/  django/  flutter/  docker/  mysql/  postgres/  mongo/",
      ctaHire: "$ hire_thiago.sh",
      ctaProjects: "$ view_projects.sh",
      status: "open to work",
    },
    about: {
      tag: "// about",
      title: "README.md",
      heading: "Hi, I'm Thiago.",
      paragraphs: [
        "I'm an Information Systems senior at FIAP. I haven't landed my first developer job yet — but that hasn't stopped me from coding. If anything, it's pushed me to build even more.",
        "I've built entire systems on my own: mobile apps in Kotlin and Flutter, full-stack web platforms with Spring Boot, Django, ReactJS and Vue, integrations with Firebase, REST APIs, and MySQL/PostgreSQL databases.",
        "I'm comfortable with agile workflows (Scrum, Kanban, LEAN) and genuinely interested in distributed architectures, microservices and real-time systems. Effort and curiosity close any experience gap — and I'm ready to prove that on the right team.",
      ],
      meta: [
        { k: "location", v: "Marília, SP — Brazil" },
        { k: "education", v: "FIAP · Information Systems (2026)" },
        { k: "languages", v: "Portuguese · English (Advanced) · 日本語 (Basic)" },
        { k: "status", v: "open_to_work = true" },
      ],
      asideTitle: "stats.json",
    },
    skills: {
      tag: "// skills",
      title: "tech_stack.ts",
      subtitle: "Languages, frameworks and concepts I've worked with.",
      groups: {
        languages: "languages",
        frontend: "frontend",
        backend: "backend",
        mobile: "mobile",
        data: "data & cloud",
        concepts: "concepts",
      },
    },
    projects: {
      tag: "// projects",
      title: "projects/",
      subtitle: "Systems I've built — some entirely solo, from scratch.",
      viewCode: "view code",
      stack: "stack",
      role: "role",
      year: "year",
      items: {
        smarthas: {
          title: "SmartHAS",
          desc: "IoT mobile app for home security with sensor integration, automation and real-time intelligent notifications.",
          role: "Mobile Developer (solo)",
        },
        seca: {
          title: "SECA — Global Solution 4",
          desc: "Cross-platform mobile app for soil and climate analysis, real-time collection and processing of environmental data.",
          role: "Full-stack Mobile",
        },
        petshop: {
          title: "Petshop Management — Global Solution 3",
          desc: "Web platform for managing clients, pets, appointments and financial operations. Spring Boot backend, React frontend.",
          role: "Full-stack Developer",
        },
        godigital: {
          title: "GoDigital Code",
          desc: "Web system for business management focused on accelerating digital transformation for small businesses.",
          role: "Backend Developer",
        },
        energia: {
          title: "Sustainable Energy — Global Solution 2",
          desc: "Solution for managing and analyzing renewable energy consumption data with an interactive dashboard.",
          role: "Full-stack Developer",
        },
        techteste: {
          title: "TECH TESTE — Contemporary Challenges",
          desc: "Web app for analyzing data related to the UN Sustainable Development Goals (SDGs).",
          role: "Full-stack Developer",
        },
      },
    },
    timeline: {
      tag: "// timeline",
      title: "git log --career",
      subtitle: "Professional and academic history.",
      items: [
        {
          type: "edu",
          hash: "a1f93c2",
          when: "2022 — 2026",
          title: "Bachelor in Information Systems",
          where: "FIAP · São Paulo, Brazil",
          desc: "Focus on software engineering, distributed systems architecture and agile development.",
        },
        {
          type: "work",
          hash: "7c2e1b0",
          when: "06/2022 — 01/2023",
          title: "IT Support & Infrastructure Intern",
          where: "Marília, SP",
          desc: "Active Directory, GPO and file server administration. Task automation with scripts. Infrastructure restructuring projects following LEAN and Kanban.",
        },
        {
          type: "build",
          hash: "d4e8a91",
          when: "2023 — present",
          title: "Building, coding, learning",
          where: "Academic & personal projects",
          desc: "Six full-stack systems delivered. Java, Spring, React, Vue, Node, Flutter, Django, MySQL, Docker — hands-on, every day.",
        },
      ],
    },
    contact: {
      tag: "// contact",
      title: "let's_work.sh",
      heading: "Let's build something together.",
      subtitle: "I'm openly looking for my first job as a developer. If you're hiring — or just want to chat — drop me a line.",
      mailBtn: "send email",
      copyBtn: "copy email",
      copied: "copied!",
    },
    footer: {
      built: "Built with React + Tailwind. Hosted on Vercel.",
      year: new Date().getFullYear(),
    },
  },
};

const I18nContext = createContext({ lang: "pt", t: translations.pt, toggle: () => {} });

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "pt";
    return window.localStorage.getItem("portfolio.lang") || "pt";
  });

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next = prev === "pt" ? "en" : "pt";
      if (typeof window !== "undefined") window.localStorage.setItem("portfolio.lang", next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ lang, t: translations[lang], toggle }), [lang, toggle]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
