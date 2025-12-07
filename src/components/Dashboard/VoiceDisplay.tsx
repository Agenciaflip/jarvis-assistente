'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useJarvis } from '@/store/useJarvis'
import { Volume2 } from 'lucide-react'

export default function VoiceDisplay() {
  const { currentMessage, isSpeaking } = useJarvis()

  return (
    <AnimatePresence>
      {isSpeaking && currentMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-50 max-w-2xl"
        >
          <div className="bg-black/90 backdrop-blur-xl border border-blue-500/30 rounded-2xl px-6 py-4 shadow-2xl shadow-blue-500/20">
            <div className="flex items-start gap-4">
              {/* Ícone de volume animado */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity
                }}
              >
                <Volume2 className="w-6 h-6 text-blue-400" />
              </motion.div>

              {/* Texto sendo falado */}
              <div className="flex-1">
                <p className="text-lg text-white leading-relaxed">
                  {currentMessage}
                </p>

                {/* Barra de onda sonora */}
                <div className="flex items-center gap-1 mt-3">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-gradient-to-t from-blue-500 to-cyan-500 rounded-full"
                      animate={{
                        height: [4, Math.random() * 20 + 10, 4]
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        delay: i * 0.05
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
