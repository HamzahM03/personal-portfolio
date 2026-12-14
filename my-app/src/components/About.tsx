import Image from "next/image"
import { Mail } from "lucide-react"
import { SiGithub, SiLinkedin } from "react-icons/si"
import Section from "./Section"

export default function About() {
  return (
    <Section id="about" className="py-32 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-center mb-20 tracking-tight">About</h2>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <p>
              I&apos;m pursuing a B.S. in Computer Science at the College of Staten Island, with an expected
              graduation date of December 2026. At the New York City Office of Management and Budget,
              I help build AIMS, a platform for assessing municipal assets and reporting on the city&apos;s portfolio.
            </p>
            <p>
              I completed the CUNY Tech Prep Data Science Fellowship, where I built machine learning
              workflows in Python and SQL. Since 2024, I&apos;ve volunteered as an academic tutor in the
              College of Staten Island Computer Science Club, helping students with data structures,
              algorithms, and technical interviews.
            </p>
            <div className="flex gap-6 pt-4">
              <a href="https://github.com/HamzahM03" aria-label="GitHub" className="text-gray-400 hover:text-black" target="_blank" rel="noreferrer"><SiGithub size={20} /></a>
              <a href="https://www.linkedin.com/in/hamzah-marie-4270621b5/" aria-label="LinkedIn" className="text-gray-400 hover:text-black" target="_blank" rel="noreferrer"><SiLinkedin size={20} /></a>
              <a href="#contact" aria-label="Contact" className="text-gray-400 hover:text-black"><Mail size={20} /></a>
            </div>
          </div>
          <div className="relative h-80 md:h-[28rem] rounded-lg overflow-hidden border">
            <Image src="/coding-ctp-img.jpg" alt="Hamzah coding at CUNY Tech Prep" fill className="object-cover object-[50%_35%]" sizes="(min-width: 1024px) 416px, (min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </div>
    </Section>
  )
}
