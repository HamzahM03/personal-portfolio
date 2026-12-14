import Section from "./Section"
import Image from "next/image"
import { SiGithub } from "react-icons/si"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Sports Management System",
    description: "A multi-tenant platform for participant enrollment, attendance, package management, and administrative workflows. The PostgreSQL schema and authorization layer enforce role-based access and keep each organization’s data isolated.",
    technologies: ["FastAPI", "PostgreSQL", "AWS S3", "HTMX"],
    image: { src: "/SportsLogo.jpg", alt: "Sports Management System", fit: "object-cover" },
    repository: "https://github.com/HamzahM03/coach_manager",
  },
  {
    title: "Steam Engine — Game Recommendation Platform",
    description: "A recommendation app covering 82,000+ Steam games. The Python backend uses TF-IDF to vectorize game descriptions and cosine similarity to retrieve related titles. A Next.js frontend lets users search the catalog and browse recommendations.",
    technologies: ["Next.js", "FastAPI", "Python", "TF-IDF", "Cosine similarity"],
    image: { src: "/SteamEngineLogo.png", alt: "Steam Engine logo", fit: "object-contain p-8" },
    repository: "https://github.com/HamzahM03/DeployedSteamEngine",
    demo: "https://deployedsteamengine.onrender.com/",
  },
]

export default function Projects() {
  return (
    <Section id="projects" className="py-32 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-center mb-20 tracking-tight">Featured Projects</h2>

        <div className="space-y-16">
          {projects.map(({ title, description, technologies, image, repository, demo }) => (
            <article key={title} className="border-b border-gray-200 pb-16 last:border-b-0">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <a
                  href={demo ?? repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block h-64 rounded-lg overflow-hidden border bg-gray-50"
                  aria-label={`Open ${title} ${demo ? "live demo" : "GitHub repository"} in a new tab`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className={`${image.fit} transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]`}
                    sizes="(min-width: 1024px) 432px, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>

                <div>
                  <h3 className="text-xl font-medium mb-4">{title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {technologies.map(technology => (
                      <span key={technology} className="inline-flex items-center rounded-full border px-3 py-1 text-xs text-gray-800 bg-white">
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:border-black"
                    >
                      <SiGithub size={16} />
                      Code
                    </a>
                    {demo && (
                      <a
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:border-black"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
