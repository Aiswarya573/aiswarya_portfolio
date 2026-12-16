
import { Link, useParams } from 'react-router-dom'
import { Code2, ExternalLink, ArrowLeft } from 'lucide-react'
import { projects } from '../data/Projects.js'

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)

  if (!project) {
    return (
      <div className="section-container text-center">
        <h2 className="text-3xl font-bold">Project not found</h2>
        <Link to="/" className="primary-btn inline-flex mt-6">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <section className="max-w-5xl mx-auto px-6 pt-32 pb-20">
      <Link to="/" className="inline-flex gap-2 muted-text mb-10">
        <ArrowLeft size={18} /> Back to Portfolio
      </Link>

      <div className={`h-2 rounded-full bg-gradient-to-r
        ${project.color}`} />

      <p className="section-label mt-10">{project.category}</p>

      <h1 className="text-4xl md:text-6xl font-black mt-4">
        {project.title}
      </h1>

      <p className="muted-text text-lg leading-8 mt-7">
        {project.description}
      </p>

      <div className="glass-card p-8 mt-10">
        <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
        <p className="muted-text leading-8">{project.description}</p>

        <h3 className="font-bold text-xl mt-8 mb-3">Problem Statement</h3>
        <p className="muted-text leading-8">{project.problem}</p>

        <h3 className="font-bold text-xl mt-8 mb-3">My Approach</h3>
        <p className="muted-text leading-8">{project.solution}</p>

        <h3 className="font-bold text-xl mt-8 mb-4">Technologies Used</h3>
        <div className="flex flex-wrap gap-3">
          {project.tools.map(tool => (
            <span key={tool} className="tech-tag">{tool}</span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mt-10">

          <a href={project.github}
            target="_blank"
            rel="noreferrer"
            className="secondary-btn">
            <Code2 size={17} /> GitHub
          </a>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              <ExternalLink size={17} /> Live Demo
            </a>
          )}

        </div>
      </div>
    </section>
  )
}
