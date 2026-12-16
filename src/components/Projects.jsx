import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/Projects.js'

export default function Projects() {
  return (
    <section id="projects" className="section-container">

      <p className="section-label">MY RECENT WORK</p>

      <div className="flex justify-between items-end flex-wrap gap-4">
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <p className="muted-text text-sm">
          Explore my work →
        </p>
      </div>

      <div className="projects-horizontal mt-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="project-horizontal-card"
          >
            <Link
              to={`/projects/${project.slug}`}
              className="glass-card project-card block h-full overflow-hidden"
            >
              <div
                className={`h-2 bg-gradient-to-r ${project.color}`}
              />

              <div className="p-7">
                <div className="flex justify-between items-center">
                  <span className="text-4xl font-black gradient-text">
                    {project.number}
                  </span>
                  <ArrowUpRight className="accent-color" />
                </div>

                <p className="accent-color text-xs uppercase tracking-widest mt-7">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold mt-3 min-h-[56px]">
                  {project.title}
                </h3>

                <p className="muted-text text-sm leading-7 mt-3 min-h-[100px]">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tools.map(tool => (
                    <span key={tool} className="tech-tag">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 accent-color mt-8 text-sm font-semibold">
                  View Project <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <p className="muted-text text-xs mt-5">
        Scroll horizontally to explore all projects →
      </p>

    </section>
  )
}
