
import { motion } from 'framer-motion'

export default function Scene3D() {
  return (
    <div className="relative w-full max-w-lg mx-auto
      aspect-square flex items-center justify-center">

      {/* Background glow */}
      <div className="absolute w-72 h-72 rounded-full
        blur-3xl opacity-20"
        style={{ background: '#8b5cf6' }}
      />

      {/* Outer orbit */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute w-80 h-80 rounded-full
          border border-purple-400/30"
      />

      {/* Second orbit */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute w-64 h-64 rounded-full
          border border-blue-400/30"
      />

      {/* Main 3D orb */}
      <motion.div
        animate={{ y: [-12, 12, -12] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="relative z-10 w-48 h-48 rounded-full
          flex items-center justify-center"
        style={{
          background: 'radial-gradient(circle at 30% 25%, #c4b5fd, #7c3aed 45%, #111827 85%)',
          boxShadow: '0 0 70px rgba(139,92,246,0.45), inset -15px -15px 35px rgba(0,0,0,0.5)'
        }}
      >
        <span className="text-6xl font-black text-white">
          A
        </span>
      </motion.div>

      {/* Floating cards */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-12 right-2 glass-card
          p-4 rounded-2xl z-20"
      >
        <span className="text-2xl">📊</span>
        <p className="text-xs font-bold mt-1">Data Analytics</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
        className="absolute bottom-16 left-0 glass-card
          p-4 rounded-2xl z-20"
      >
        <span className="text-2xl">🤖</span>
        <p className="text-xs font-bold mt-1">Artificial AI</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-8 right-8 glass-card
          p-3 rounded-xl z-20"
      >
        <span className="text-xl">💻</span>
        <p className="text-xs font-bold mt-1">Developer</p>
      </motion.div>

    </div>
  )
}
