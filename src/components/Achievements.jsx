
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Keyboard,
  ShieldCheck,
  Trophy,
  Code,
  BriefcaseBusiness,
  Eye,
  Download,
  ExternalLink,
  X,
  FileText,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const achievements = [
  {
    id: 1,
    title: 'Junior Typewriting',
    subtitle: 'Distinction',
    description:
      'Successfully completed the Junior Typewriting examination with Distinction.',
    category: 'Academic Achievement',
    icon: Keyboard,
    files: [
      {
        name: 'Typewriting Certificate',
        url: '/achievements/typewriting-distinction.pdf'
      }
    ]
  },
  {
    id: 2,
    title: 'National Cadet Corps (NCC)',
    subtitle: 'Grade A',
    description:
      'Achieved Grade A in NCC, demonstrating discipline, teamwork and commitment.',
    category: 'Leadership & Discipline',
    icon: ShieldCheck,
    files: [
      {
        name: 'NCC Certificate 1',
        url: '/achievements/ncc-certificate-1.pdf'
      },
      {
        name: 'NCC Certificate 2',
        url: '/achievements/ncc-certificate-2.pdf'
      }
    ]
  },
  {
    id: 3,
    title: 'EPICX Hackathon',
    subtitle: 'Participation',
    description:
      'Participated in EPICX Hackathon and gained experience in innovation and collaborative problem-solving.',
    category: 'Technical Achievement',
    icon: Trophy,
    files: [
      {
        name: 'Hackathon Certificate',
        url: '/achievements/epicx-hackathon.pdf'
      }
    ]
  },
  {
    id: 4,
    title: 'Blind Coding Event',
    subtitle: 'Participation – Karpagam College',
    description:
      'Participated in a Blind Coding event conducted at Karpagam College, demonstrating programming skills and problem-solving ability.',
    category: 'Technical Event',
    icon: Code,
    files: [
      {
        name: 'Blind Coding Certificate',
        url: '/achievements/blind-coding.pdf'
      }
    ]
  },
  {
    id: 5,
    title: 'Field Investigator',
    subtitle: 'State Level Achievement Survey',
    description:
      'Served as a Field Investigator in the State Level Achievement Survey under the Tamil Nadu School Education Department.',
    category: 'Professional Recognition',
    icon: BriefcaseBusiness,
    files: [
      {
        name: 'Field Investigator Certificate',
        url: '/achievements/field-investigator.pdf'
      }
    ]
  }
]

export default function Achievements() {
  const [selected, setSelected] = useState(null)
  const [activeFile, setActiveFile] = useState(null)
  const [fileError, setFileError] = useState(false)

  const openAchievement = (item) => {
    setSelected(item)
    setActiveFile(item.files[0])
    setFileError(false)
  }

  const closeAchievement = () => {
    setSelected(null)
    setActiveFile(null)
    setFileError(false)
  }

  const scrollCards = (direction) => {
    const container = document.getElementById('achievement-cards')

    if (container) {
      container.scrollBy({
        left: direction * 340,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="achievements" className="section-container">

      <p className="section-label">
        MILESTONES & RECOGNITION
      </p>

      <div className="flex flex-wrap justify-between items-center gap-4">

        <h2 className="section-title">
          My <span className="gradient-text">Achievements</span>
        </h2>

        {/* Navigation Arrows */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            aria-label="Previous achievements"
            className="secondary-btn"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scrollCards(1)}
            aria-label="Next achievements"
            className="secondary-btn"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </div>

      <p className="muted-text mt-4">
        Recognizing my academic accomplishments,
        extracurricular activities and professional experiences.
      </p>

      {/* Horizontal Achievement Cards */}
      <div
        id="achievement-cards"
        className="flex gap-6 mt-10 overflow-x-auto scroll-smooth pb-5 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'thin' }}
      >

        {achievements.map((item, index) => {
          const Icon = item.icon

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card p-6 flex flex-col shrink-0 w-[280px] sm:w-[320px] snap-start"
            >

              <div className="flex justify-between items-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-purple-500/10">
                  <Icon size={29} className="accent-color" />
                </div>

                <Award size={21} className="accent-color" />
              </div>

              <p className="text-xs muted-text mt-5">
                {item.category}
              </p>

              <h3 className="font-bold text-lg mt-2">
                {item.title}
              </h3>

              <p className="accent-color text-sm font-semibold mt-1">
                {item.subtitle}
              </p>

              <p className="muted-text text-sm mt-3 flex-1">
                {item.description}
              </p>

              <button
                type="button"
                onClick={() => openAchievement(item)}
                className="primary-btn mt-6 w-full"
              >
                <Eye size={17} />
                View Proof

                {item.files.length > 1 && (
                  <span className="ml-1">
                    ({item.files.length})
                  </span>
                )}
              </button>

            </motion.div>
          )
        })}

      </div>

      {/* Achievement Proof Preview Modal */}
      {selected && activeFile && (
        <div
          className="certificate-overlay"
          onClick={closeAchievement}
        >
          <div
            className="certificate-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex justify-between items-center p-5 border-b border-current/10">

              <div>
                <h3 className="font-bold">
                  {selected.title}
                </h3>

                <p className="muted-text text-xs mt-1">
                  {selected.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={closeAchievement}
                aria-label="Close preview"
                className="p-2 rounded-lg hover:bg-current/10"
              >
                <X size={24} />
              </button>

            </div>

            {/* Multiple Certificates */}
            {selected.files.length > 1 && (
              <div className="flex flex-wrap gap-2 p-4 border-b border-current/10">

                {selected.files.map((file, index) => (
                  <button
                    key={file.url}
                    type="button"
                    onClick={() => {
                      setActiveFile(file)
                      setFileError(false)
                    }}
                    className={
                      activeFile?.url === file.url
                        ? 'primary-btn'
                        : 'secondary-btn'
                    }
                  >
                    Certificate {index + 1}
                  </button>
                ))}

              </div>
            )}

            {/* PDF Preview */}
            <div className="certificate-preview">

              {fileError ? (
                <div className="flex flex-col items-center justify-center text-center p-6 h-full">

                  <FileText
                    size={45}
                    className="accent-color mb-4"
                  />

                  <p className="font-semibold">
                    Document could not be displayed.
                  </p>

                  <p className="muted-text text-sm mt-2">
                    Please verify the PDF filename and location.
                  </p>

                  <a
                    href={activeFile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-btn mt-5"
                  >
                    Open Document
                  </a>

                </div>
              ) : (
                <iframe
                  key={activeFile.url}
                  src={activeFile.url}
                  title={activeFile.name}
                  className="w-full h-full border-0"
                />
              )}

            </div>

            {/* Download & Open */}
            <div className="p-4 flex flex-wrap justify-end gap-3">

              <a
                href={activeFile.url}
                download
                className="secondary-btn"
              >
                <Download size={16} />
                Download
              </a>

              <a
                href={activeFile.url}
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
