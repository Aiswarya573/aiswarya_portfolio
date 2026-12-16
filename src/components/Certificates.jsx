
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Eye,
  X,
  ExternalLink,
  Download,
  FileText,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const certificates = [
  {
    id: 1,
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    date: '2026',
    file: '/certificates/data-analytics-essentials.pdf',
  },
  {
    id: 2,
    title: 'Modern AI',
    issuer: 'Cisco Networking Academy',
    date: '2026',
    file: '/certificates/modern-ai.pdf',
  },
  {
    id: 3,
    title: 'Prompt Engineering',
    issuer: 'Sarveshwar Academy',
    date: '2026',
    file: '/certificates/prompt-engineering.pdf',
  },
  {
    id: 4,
    title: 'Data Science Essentials',
    issuer: 'Cisco Networking Academy',
    date: '2026',
    file: '/certificates/data-science-essentials.pdf',
  },
  {
    id: 5,
    title: 'Business Intelligence',
    issuer: 'Infosys Springboard',
    date: '2026',
    file: '/certificates/business-intelligence.pdf',
  },
  {
    id: 6,
    title: 'Internship Completion Certificate',
    issuer: 'NextSkill Technologies',
    date: '2026',
    file: '/certificates/internship-completion.pdf',
  },
]

export default function Certificates() {
  const [selected, setSelected] = useState(null)
  const [fileError, setFileError] = useState(false)

  const openCertificate = (cert) => {
    setFileError(false)
    setSelected(cert)
  }

  const closeCertificate = () => {
    setSelected(null)
    setFileError(false)
  }

  const scrollCards = (direction) => {
    const container = document.getElementById('certificate-cards')
    if (container) {
      container.scrollBy({
        left: direction * 340,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="certificates" className="section-container">

      <p className="section-label">MY ACHIEVEMENTS</p>

      <div className="flex flex-wrap justify-between items-center gap-4">
        <h2 className="section-title">
          Licenses &{' '}
          <span className="gradient-text">Certifications</span>
        </h2>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            aria-label="Previous certificates"
            className="secondary-btn"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scrollCards(1)}
            aria-label="Next certificates"
            className="secondary-btn"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <p className="muted-text mt-4">
        Continuous learning and professional development.
      </p>

      {/* Horizontal Certificate Cards */}
      <div
        id="certificate-cards"
        className="flex gap-6 mt-10 overflow-x-auto scroll-smooth pb-5 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'thin' }}
      >
        {certificates.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="glass-card p-6 flex flex-col shrink-0 w-[280px] sm:w-[320px] snap-start"
          >
            <div className="flex justify-between items-center">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-purple-500/10">
                <Award size={30} className="accent-color" />
              </div>

              <span className="text-xs muted-text">{cert.date}</span>
            </div>

            <h3 className="font-bold text-lg mt-6 min-h-[56px]">
              {cert.title}
            </h3>

            <p className="muted-text text-sm mt-2 flex-1">
              {cert.issuer}
            </p>

            <button
              type="button"
              onClick={() => openCertificate(cert)}
              className="primary-btn mt-7 w-full"
            >
              <Eye size={17} />
              View Certificate
            </button>
          </motion.div>
        ))}
      </div>

      {/* Certificate Preview Modal */}
      {selected && (
        <div
          className="certificate-overlay"
          onClick={closeCertificate}
        >
          <div
            className="certificate-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-current/10">
              <div>
                <h3 className="font-bold">{selected.title}</h3>
                <p className="muted-text text-xs mt-1">
                  {selected.issuer}
                </p>
              </div>

              <button
                type="button"
                onClick={closeCertificate}
                aria-label="Close certificate"
                className="p-2 rounded-lg hover:bg-current/10"
              >
                <X size={24} />
              </button>
            </div>

            <div className="certificate-preview">
              {fileError ? (
                <div className="flex flex-col items-center justify-center text-center p-6 h-full">
                  <FileText size={45} className="accent-color mb-4" />

                  <p className="font-semibold">
                    Certificate file could not be displayed.
                  </p>

                  <p className="muted-text text-sm mt-2">
                    Check the PDF filename and location inside public/certificates.
                  </p>

                  <a
                    href={selected.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-btn mt-5"
                  >
                    Open PDF
                  </a>
                </div>
              ) : (
                <iframe
                  key={selected.file}
                  src={`${selected.file}#toolbar=1&navpanes=0`}
                  title={selected.title}
                  className="w-full h-full border-0"
                />
              )}
            </div>

            <div className="p-4 flex flex-wrap justify-end gap-3">
              <a
                href={selected.file}
                download
                className="secondary-btn"
              >
                <Download size={16} />
                Download
              </a>

              <a
                href={selected.file}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                <ExternalLink size={16} />
                Open Original
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
