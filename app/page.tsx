import { prisma } from "@/lib/prisma";
import { portfolio as fallbackPortfolio } from "./data/portfolio";

async function getPortfolio() {
  try {
    const [profile, projects, skillGroups] = await Promise.all([
      prisma.profile.findUnique({ where: { id: 1 } }),
      prisma.project.findMany({
        where: { featured: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.skillGroup.findMany({
        orderBy: { id: "asc" },
      }),
    ]);

    return {
      ...fallbackPortfolio,
      name: profile?.name ?? fallbackPortfolio.name,
      role: profile?.role ?? fallbackPortfolio.role,
      headline: profile?.headline ?? fallbackPortfolio.headline,
      bio: profile?.bio ?? fallbackPortfolio.bio,
      links: {
        email: profile?.email ? toEmailHref(profile.email) : fallbackPortfolio.links.email,
        github: profile?.github ?? fallbackPortfolio.links.github,
        linkedin: profile?.linkedin ?? fallbackPortfolio.links.linkedin,
        resume: profile?.resume ?? fallbackPortfolio.links.resume,
      },
      projects:
        projects.length > 0
          ? projects.map((project) => ({
              title: project.title,
              description: project.description,
              tech: project.tech,
              github: project.github ?? "#",
              demo: project.demo ?? "#",
            }))
          : fallbackPortfolio.projects,
      skills:
        skillGroups.length > 0
          ? skillGroups.map((group) => ({
              category: group.category,
              items: group.items,
            }))
          : fallbackPortfolio.skills,
    };
  } catch {
    return fallbackPortfolio;
  }
}

function toEmailHref(email: string) {
  return email.startsWith("mailto:") ? email : `mailto:${email}`;
}

export default async function Home() {
  const portfolio = await getPortfolio();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="sticky top-0 z-10 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#hero" className="font-semibold">
            {portfolio.name}
          </a>

          <div className="hidden gap-6 text-sm text-zinc-300 sm:flex">
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#skills" className="hover:text-white">
              Skills
            </a>
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section id="hero" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
          {portfolio.role}
        </p>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          {portfolio.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
          {portfolio.bio}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-md bg-cyan-400 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-cyan-300"
          >
            View Projects
          </a>
          <a
            href={portfolio.links.email}
            className="rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Contact Me
          </a>
          <a
            href={portfolio.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            GitHub
          </a>
        </div>
      </section>

      <section id="projects" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold">Featured Projects</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {portfolio.projects.map((project) => (
              <article
                key={project.title}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-4 text-sm font-medium">
                  <a href={project.github} className="text-cyan-300 hover:text-cyan-200">
                    Code
                  </a>
                  <a href={project.demo} className="text-cyan-300 hover:text-cyan-200">
                    Demo
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold">Skills</h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="font-semibold text-cyan-300">{group.category}</h3>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold">About</h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {portfolio.about.map((item) => (
              <p
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-5 text-sm leading-6 text-zinc-300"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Interested in working together or reviewing my experience? Reach me through
            email or GitHub.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={portfolio.links.email}
              className="rounded-md bg-cyan-400 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-cyan-300"
            >
              Email Me
            </a>
            <a
              href={portfolio.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              GitHub
            </a>
            <a
              href={portfolio.links.linkedin}
              className="rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
