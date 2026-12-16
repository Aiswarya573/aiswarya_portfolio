
const skills = [
  'SQL',
  'Python',
  'Advanced Excel',
  'Google Sheets',
  'Power BI',
  'Tableau',
  'React',
  'AI Tools',
  'Git',
  'GitHub',
  'HTML',
  'CSS',
  'JavaScript',
  'Streamlit',
]

export default function Skills() {
  return (
    <section id="skills" className="section-container py-20 overflow-hidden">

      <p className="section-label text-center">
        MY TECH STACK
      </p>

      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Skills & Technologies
      </h2>

      <div className="skill-marquee">
        <div className="skill-track">
          {[...skills, ...skills].map((skill, index) => (
            <div className="skill-pill" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
