"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

interface SplashScreenProps {
  imageUrl: string
  onComplete: () => void
}

export function SplashScreen({ imageUrl, onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Show splash for 2 seconds, then fade out
    const timer = setTimeout(() => {
      setIsVisible(false)
      // Wait for fade-out animation to complete before calling onComplete
      setTimeout(() => {
        onComplete()
      }, 1000) // Match fade-out duration
    }, 2000)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 0.98,
            filter: 'blur(10px)',
            transition: {
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
              opacity: { duration: 0.6 },
              scale: { duration: 0.8 },
              filter: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
            }
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[9999] bg-black overflow-hidden"
        >
          {/* Central Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.15, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{
              duration: 1.4,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-full h-full max-w-7xl mx-auto px-4 md:px-8">
              <motion.div
                className="relative w-full h-full min-h-[500px] md:min-h-[700px]"
                animate={{ scale: [1, 1.05] }}
                transition={{
                  duration: 2.5,
                  ease: [0.25, 0.46, 0.45, 0.94], // Smooth, premium easing
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                <Image
                  src={imageUrl}
                  alt="ANTI CHAOS"
                  fill
                  className="object-contain"
                  priority
                  sizes="100vw"
                  quality={95}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Bold Typography Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          >
            <h1 className="font-poppins text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase tracking-[0.15em] md:tracking-[0.2em] lg:tracking-[0.25em] text-center px-6 drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
              WELCOME TO THE DROP
            </h1>
          </motion.div>

          {/* Dark Overlay for Readability - Cinematic Gradient */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"
          />

          {/* Vignette Effect for Cinematic Look */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-radial-gradient" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/40" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

