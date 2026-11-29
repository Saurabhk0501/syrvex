
import {
  Code2,
  Monitor,
  Database,
  Cloud,
  Workflow,
  type LucideIcon,
} from "lucide-react";

interface Technology {
  name: string;
  symbol: string;
  color: string;
}

interface TechnologyCategory {
  title: string;
  icon: LucideIcon;
  technologies: Technology[];
}

const categories: TechnologyCategory[] = [
  {
    title: "Backend Development",
    icon: Code2,
    technologies: [
      {
        name: "C#",
        symbol: "C#",
        color: "#A78BFA",
      },
      {
        name: ".NET",
        symbol: ".NET",
        color: "#C084FC",
      },
      {
        name: "ASP.NET Core",
        symbol: "ASP",
        color: "#818CF8",
      },
      {
        name: "Node.js",
        symbol: "JS",
        color: "#4ADE80",
      },
    ],
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    technologies: [
      {
        name: "Angular",
        symbol: "A",
        color: "#F43F5E",
      },
      {
        name: "React",
        symbol: "⚛",
        color: "#22D3EE",
      },
      {
        name: "Next.js",
        symbol: "N",
        color: "#FFFFFF",
      },
      {
        name: "TypeScript",
        symbol: "TS",
        color: "#60A5FA",
      },
    ],
  },
  {
    title: "Database Technologies",
    icon: Database,
    technologies: [
      {
        name: "SQL Server",
        symbol: "SQL",
        color: "#F87171",
      },
      {
        name: "Entity Framework Core",
        symbol: "EF",
        color: "#A78BFA",
      },
      {
        name: "T-SQL",
        symbol: "TSQL",
        color: "#FB923C",
      },
      {
        name: "LINQ",
        symbol: "LINQ",
        color: "#38BDF8",
      },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    icon: Cloud,
    technologies: [
      {
        name: "Microsoft Azure",
        symbol: "Az",
        color: "#38BDF8",
      },
      {
        name: "AWS",
        symbol: "AWS",
        color: "#FBBF24",
      },
      {
        name: "Docker",
        symbol: "DK",
        color: "#0EA5E9",
      },
      {
        name: "RabbitMQ",
        symbol: "MQ",
        color: "#FB923C",
      },
    ],
  },
  {
    title: "DevOps & Development Tools",
    icon: Workflow,
    technologies: [
      {
        name: "GitHub",
        symbol: "GH",
        color: "#FFFFFF",
      },
      {
        name: "Azure DevOps",
        symbol: "ADO",
        color: "#60A5FA",
      },
      {
        name: "Git",
        symbol: "GIT",
        color: "#F97316",
      },
      {
        name: "Postman",
        symbol: "PM",
        color: "#FB923C",
      },
    ],
  },
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      aria-labelledby="technologies-title"
      className="relative isolate overflow-hidden
                 section-padding"
    >
      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
                   left-1/2 top-0 -z-10
                   h-[450px] w-[450px]
                   -translate-x-1/2 rounded-full
                   bg-violet-600/10 blur-[140px]"
      />

      <div className="section-container">

        {/* Section Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span
            className="inline-flex rounded-full
                       border border-violet-500/20
                       bg-violet-500/10 px-4 py-2
                       text-xs font-semibold uppercase
                       tracking-[0.2em] text-violet-400"
          >
            Our Technology Stack
          </span>

          <h2
            id="technologies-title"
            className="mt-6 text-4xl font-bold
                       tracking-tight md:text-5xl
                       lg:text-6xl"
          >
            Powered by

            <span
              className="mt-2 block bg-gradient-to-r
                         from-violet-400 to-cyan-400
                         bg-clip-text text-transparent"
            >
              Modern Technology.
            </span>
          </h2>

          <p
            className="mt-6 text-base leading-relaxed
                       text-slate-400 md:text-lg"
          >
            We use modern frameworks, reliable
            infrastructure and proven engineering
            practices to build scalable digital solutions.
          </p>

        </div>

        {/* Technology Categories */}

        <div className="mt-16 space-y-10">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="rounded-3xl border
                           border-white/10
                           bg-[#111827]/50 p-6 md:p-8"
              >

                <div className="mb-6 flex items-center gap-3">

                  <div
                    className="flex h-11 w-11 items-center
                               justify-center rounded-xl
                               bg-violet-500/10"
                  >
                    <Icon
                      size={23}
                      className="text-violet-400"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-xl font-bold">
                    {category.title}
                  </h3>

                </div>

                <div
                  className="grid grid-cols-2 gap-4
                             sm:grid-cols-4"
                >
                  {category.technologies.map((technology) => (
                    <div
                      key={technology.name}
                      className="group flex min-h-[130px]
                                 flex-col items-center
                                 justify-center gap-4
                                 rounded-2xl border
                                 border-white/10
                                 bg-[#080D1B]/70 p-4
                                 transition-colors
                                 hover:border-violet-500/50"
                    >

                      <span
                        aria-hidden="true"
                        className="text-2xl font-bold
                                   md:text-3xl"
                        style={{
                          color: technology.color,
                        }}
                      >
                        {technology.symbol}
                      </span>

                      <p
                        className="text-center text-xs
                                   font-medium text-slate-300
                                   sm:text-sm"
                      >
                        {technology.name}
                      </p>

                    </div>
                  ))}
                </div>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}
