
import Image from "next/image";

const technologyGroups = [
  {
    number: "01",
    title: "Backend Development",
    description:
      "Reliable server-side engineering and scalable application architecture.",
    technologies: [
      { name: "C#", logo: "csharp" },
      { name: ".NET", logo: "dotnet" },
      { name: "ASP.NET Core", logo: "aspnetcore" },
      { name: "Node.js", logo: "nodejs" },
    ],
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Modern frameworks for fast, responsive and intuitive digital experiences.",
    technologies: [
      { name: "Angular", logo: "angular" },
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "TypeScript", logo: "typescript" },
      { name: "JavaScript", logo: "javascript" },
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css3" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
    ],
  },
  {
    number: "03",
    title: "Databases & Storage",
    description:
      "Structured data management, storage and performance-oriented solutions.",
    technologies: [
      { name: "SQL Server", logo: "sqlserver" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "MySQL", logo: "mysql" },
      { name: "MongoDB", logo: "mongodb" },
      { name: "Redis", logo: "redis" },
    ],
  },
  {
    number: "04",
    title: "Cloud & DevOps",
    description:
      "Modern infrastructure, containers and automated software delivery.",
    technologies: [
      { name: "Microsoft Azure", logo: "azure" },
      { name: "AWS", logo: "aws" },
      { name: "Docker", logo: "docker" },
      { name: "Kubernetes", logo: "kubernetes" },
    ],
  },
  {
    number: "05",
    title: "Engineering & Design Tools",
    description:
      "Professional development, collaboration and product design workflows.",
    technologies: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "Azure DevOps", logo: "azuredevops" },
      { name: "RabbitMQ", logo: "rabbitmq" },
      { name: "Figma", logo: "figma" },
    ],
  },
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="relative overflow-hidden bg-[#080D1B] py-24 lg:py-32"
    >
      {/* Ambient Background */}

      <div className="pointer-events-none absolute -left-48 top-40 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Section Header */}

        <div className="mb-16 max-w-3xl">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-10 bg-violet-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Our Technology Stack
            </span>

          </div>

          <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">

            Powered by Modern

            <span className="mt-2 block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Technologies.
            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 lg:text-lg">

            We select modern frameworks, reliable infrastructure
            and appropriate engineering tools based on the
            requirements of every project.

          </p>

        </div>

        {/* Technology Categories */}

        <div className="border-b border-white/10">

          {technologyGroups.map((group) => (

            <div
              key={group.number}
              className="grid gap-8 border-t border-white/10 py-10 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-12"
            >

              {/* Category Information */}

              <div>

                <span className="text-xs font-semibold tracking-widest text-violet-400">
                  {group.number} /
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  {group.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {group.description}
                </p>

              </div>

              {/* Original Brand Logos */}

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">

                {group.technologies.map((technology) => (

                  <div
                    key={technology.name}
                    className="group flex min-h-[130px] flex-col items-center justify-center rounded-xl border border-white/5 bg-white/[0.025] px-2 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/[0.06]"
                  >

                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white p-2.5">

                      <Image
                        src={`/images/technologies/${technology.logo}.svg`}
                        alt={`${technology.name} logo`}
                        width={44}
                        height={44}
                        unoptimized
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />

                    </div>

                    <span className="mt-4 text-center text-xs font-medium text-slate-300 group-hover:text-white">

                      {technology.name}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Statement */}

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/5 p-7 md:flex-row md:items-center lg:p-9">

          <div>

            <h3 className="text-xl font-bold text-white">
              The Right Technology for Every Project.
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-400">
              Technology choices aligned with your business,
              performance and scalability requirements.
            </p>

          </div>

          <a
            href="#contact"
            className="shrink-0 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >
            Discuss Your Requirements
          </a>

        </div>

      </div>

    </section>
  );
}
