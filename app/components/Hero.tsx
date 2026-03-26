'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const roles = ['Project Manager', 'Team Leader', 'Agile Practitioner', 'Problem Solver']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10 bg-white dark:bg-slate-950">
        <motion.div
          className="absolute inset-0 opacity-60 dark:opacity-40"
          animate={{
            background: [
              'radial-gradient(ellipse 80% 60% at 20% 30%, #e0e7ff 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, #f0fdf4 0%, transparent 60%)',
              'radial-gradient(ellipse 80% 60% at 60% 20%, #ede9fe 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, #dbeafe 0%, transparent 60%)',
              'radial-gradient(ellipse 80% 60% at 80% 50%, #fce7f3 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 30% 30%, #e0e7ff 0%, transparent 60%)',
              'radial-gradient(ellipse 80% 60% at 20% 30%, #e0e7ff 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, #f0fdf4 0%, transparent 60%)',
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', inset: 0 }}
        />
        <motion.div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          animate={{
            background: [
              'radial-gradient(ellipse 50% 40% at 70% 60%, #c7d2fe 0%, transparent 70%)',
              'radial-gradient(ellipse 50% 40% at 30% 40%, #bbf7d0 0%, transparent 70%)',
              'radial-gradient(ellipse 50% 40% at 60% 30%, #ddd6fe 0%, transparent 70%)',
              'radial-gradient(ellipse 50% 40% at 70% 60%, #c7d2fe 0%, transparent 70%)',
            ],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', inset: 0 }}
        />
      </div>

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-indigo-300/20 dark:bg-indigo-600/10 blur-3xl -z-10"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-violet-300/20 dark:bg-violet-600/10 blur-3xl -z-10"
        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-4xl relative"
      >
        <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">
          Welcome to my portfolio
        </p>
        <h1 className="text-6xl md:text-8xl font-bold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent">
            Sanjoyo Santoso
          </span>
        </h1>
        <div className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 font-medium mb-10 h-10">
          <span>{displayed}</span>
          <span className="inline-block w-0.5 h-7 bg-indigo-500 ml-1 animate-pulse" />
        </div>
        <motion.a
          href="#about"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40"
        >
          Get to Know Me
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10"
      >
        <div className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-600">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
