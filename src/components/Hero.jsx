
import { motion } from 'framer-motion'
import { Download, Code2, ExternalLink } from 'lucide-react'
import heroImage from '../assets/hero-woman.png'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm tracking-[0.3em] uppercase accent-color mb-5">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Hi, I'm <span className="gradient-text">Aiswarya M</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mt-6">
            Data Analytics & AI Developer
          </h2>

          <p className="muted-text mt-6 leading-8 max-w-lg">
            I enjoy transforming data into meaningful insights
            and building intelligent applications using modern
            technologies. Welcome to my digital space!
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a href="/Aiswarya_Resume.pdf" download className="secondary-btn">
              <Download size={17} /> Resume
            </a>
          </div>

          <div className="flex gap-5 mt-9">
            <a
              href="https://github.com/Aiswarya573?tab=repositories"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex items-center gap-2 nav-link"
            >
              <Code2 size={22} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/aiswarya-m-257002381/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex items-center gap-2 nav-link"
            >
              <ExternalLink size={22} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE - 3D WOMAN IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          <motion.img
            src={heroImage}
            alt="3D AI and Data Analytics Developer"
            className="hero-image"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

         <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs tracking-widest muted-text whitespace-nowrap">
         CREATIVITY • DATA • INNOVATION
         </div>
        </motion.div>

      </div>
    </section>
  )
}
