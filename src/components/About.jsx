
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-label">GET TO KNOW ME</p>
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="glass-card mt-10 p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-5">
            Curious Mind. Analytical Thinking. Creative Building.
          </h3>

          <p className="muted-text leading-8">
            I'm Aiswarya M, a final-semester MCA student
            interested in Data Analytics, Artificial Intelligence
            and modern application development.
          </p>

          <p className="muted-text leading-8 mt-5">
            I work with SQL, Advanced Excel, Power BI and Tableau
            to explore data and create meaningful visualizations.
            I'm also interested in building AI-powered applications
            and improving my frontend development skills.
          </p>

          <div className="grid sm:grid-cols-3 gap-5 mt-9">
            <div>
              <h4 className="gradient-text text-3xl font-bold">05</h4>
              <p className="muted-text text-sm">Featured Projects</p>
            </div>
            <div>
              <h4 className="gradient-text text-3xl font-bold">06</h4>
              <p className="muted-text text-sm">Technical Skills</p>
            </div>
            <div>
              <h4 className="gradient-text text-3xl font-bold">MCA</h4>
              <p className="muted-text text-sm">Education</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
