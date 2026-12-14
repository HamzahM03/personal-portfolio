import Section from "./Section"

const experience = [
  {
    organization: "New York City Office of Management and Budget (OMB)",
    role: "Software Development Intern / College Aide",
    location: "New York, NY",
    start: { label: "Jun 2026", date: "2026-06" },
    end: null,
    highlights: [
      "Engineered AIMS, a FastAPI and DuckDB platform supporting 6,000+ municipal assets. Its router, service, and repository layers support condition assessment, financial analysis, and portfolio reporting.",
      "Rebuilt the condition-scoring engine to handle weighted aggregation, critical failure thresholds, and incomplete assessments. Validated eight scoring metrics against 49 reference facilities.",
      "Profiled API, database, and serialization bottlenecks, cutting lightweight lookup latency from 400–800 ms to 60–100 ms and large multi-sheet Excel export time by about 26%.",
      "Built geospatial analytics and interactive reports, worked with stakeholders to define features, and protected sensitive asset data across maps, API responses, and exports.",
    ],
    technologies: ["Python", "FastAPI", "DuckDB", "pandas"],
  },
  {
    organization: "CUNY Tech Prep",
    role: "Data Science Fellow",
    location: "Hybrid",
    start: { label: "Jun 2025", date: "2025-06" },
    end: { label: "May 2026", date: "2026-05" },
    highlights: [
      "Selected for a competitive year-long data science fellowship spanning 11 CUNY senior colleges.",
      "Built machine learning workflows for data preparation, feature engineering, and model evaluation.",
    ],
    technologies: ["Python", "pandas", "NumPy", "SQL"],
  },
  {
    organization: "Students Who Code (Research Foundation)",
    role: "Software Development Engineering Intern",
    location: "Remote",
    start: { label: "Jun 2023", date: "2023-06" },
    end: { label: "Aug 2023", date: "2023-08" },
    highlights: [
      "Developed REST APIs supporting 500+ students across 10+ courses.",
      "Built a quiz engine with score tracking and attempt history, and validated 20+ API endpoints using Postman.",
    ],
    technologies: ["Node.js", "MongoDB", "REST APIs", "Postman"],
  },
]

export default function Experience() {
  return (
    <Section id="experience" className="py-32 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-center mb-20 tracking-tight">Experience</h2>

        <div className="space-y-8">
          {experience.map(({ organization, role, location, start, end, highlights, technologies }) => (
            <article key={organization} className="rounded-lg border p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-medium">{role}</h3>
                  <p className="text-gray-600">{organization} · {location}</p>
                </div>
                <p className="text-sm text-gray-500">
                  <time dateTime={start.date}>{start.label}</time>
                  {" – "}
                  {end ? <time dateTime={end.date}>{end.label}</time> : "Present"}
                </p>
              </div>

              <ul className="mt-4 list-disc pl-5 space-y-2 text-gray-700">
                {highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {technologies.map(technology => (
                  <span key={technology} className="inline-flex items-center rounded-full border px-3 py-1 text-xs text-gray-800 bg-white">
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}