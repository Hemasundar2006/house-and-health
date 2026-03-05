import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function ServiceCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-card bg-white/5 p-5 ring-1 ring-white/10 shadow-medium [transform-style:preserve-3d]"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-secondary/15 blur-2xl transition group-hover:bg-secondary/25" />
      <div className="text-sm font-semibold text-white">{title}</div>
      <p className="mt-2 text-sm text-white/70">{desc}</p>
      <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-secondary">
        Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </div>
    </motion.div>
  )
}

