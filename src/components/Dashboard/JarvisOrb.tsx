'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useJarvis } from '@/store/useJarvis'

export default function JarvisOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { isSpeaking } = useJarvis()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 300
    canvas.height = 300

    let animationId: number
    let phase = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const baseRadius = 80

      // Círculo externo pulsante
      const pulseRadius = baseRadius + Math.sin(phase) * (isSpeaking ? 20 : 10)

      // Gradiente radial
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, pulseRadius)
      gradient.addColorStop(0, 'rgba(0, 102, 255, 0.8)')
      gradient.addColorStop(0.5, 'rgba(176, 38, 255, 0.6)')
      gradient.addColorStop(1, 'rgba(0, 212, 255, 0.2)')

      // Desenha círculo principal
      ctx.beginPath()
      ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()

      // Glow effect
      ctx.shadowBlur = isSpeaking ? 40 : 20
      ctx.shadowColor = '#0066FF'
      ctx.stroke()
      ctx.shadowBlur = 0

      // Anéis externos
      for (let i = 1; i <= 3; i++) {
        const ringRadius = pulseRadius + (i * 20)
        const alpha = (1 - (i * 0.3)) * (isSpeaking ? 0.6 : 0.3)

        ctx.beginPath()
        ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(0, 102, 255, ${alpha})`
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // Partículas orbitando
      const particleCount = isSpeaking ? 12 : 8
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 / particleCount) * i + phase
        const distance = baseRadius + 40
        const x = centerX + Math.cos(angle) * distance
        const y = centerY + Math.sin(angle) * distance

        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fillStyle = '#00D4FF'
        ctx.fill()
        ctx.shadowBlur = 10
        ctx.shadowColor = '#00D4FF'
        ctx.fill()
        ctx.shadowBlur = 0
      }

      phase += isSpeaking ? 0.08 : 0.03
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [isSpeaking])

  return (
    <motion.div
      className="relative flex items-center justify-center"
      animate={{
        scale: isSpeaking ? [1, 1.05, 1] : 1
      }}
      transition={{
        duration: 0.5,
        repeat: isSpeaking ? Infinity : 0
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-[300px] h-[300px]"
      />

      {/* Círculo central com logo J */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 flex items-center justify-center text-6xl font-bold text-white"
          animate={{
            boxShadow: isSpeaking
              ? ['0 0 30px rgba(0, 102, 255, 0.8)', '0 0 60px rgba(176, 38, 255, 0.8)', '0 0 30px rgba(0, 212, 255, 0.8)']
              : '0 0 30px rgba(0, 102, 255, 0.5)'
          }}
          transition={{
            duration: 1,
            repeat: isSpeaking ? Infinity : 0
          }}
        >
          J
        </motion.div>
      </div>
    </motion.div>
  )
}
