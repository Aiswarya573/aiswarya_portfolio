import { Mail, Phone, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-container">
      <div className="glass-card p-10 md:p-16 text-center">
        <p className="section-label">LET'S CONNECT</p>

        <h2 className="section-title">
          Let's Build Something <span className="gradient-text">Great</span>
        </h2>

        <p className="muted-text mt-6 max-w-xl mx-auto leading-8">
          I'm interested in Data Analytics, AI applications
          and opportunities to learn, collaborate and grow.
          Feel free to connect with me!
        </p>

        <a href="mailto:aiswarya.technical@gmail.com" className="primary-btn
          inline-flex mt-8">
          <Mail size={18} /> Get In Touch
        </a>

        <div className="flex justify-center gap-7 mt-8">
          <a href="https://github.com/" target="_blank"
            rel="noreferrer"><span style={{ fontWeight: "bold", fontSize: "18px" }}>GH</span></a>
          <a href="https://linkedin.com/" target="_blank"
            rel="noreferrer"><span style={{ fontWeight: "bold", fontSize: "18px" }}>in</span></a>
        </div>
      </div>
    </section>
  )
}
