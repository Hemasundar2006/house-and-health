import React from 'react'
import { motion } from 'framer-motion'

export function StatCard({ label, value }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="rounded-card bg-white/5 p-4 ring-1 ring-white/10 shadow-medium"
    >
      <div className="text-xs font-semibold text-white/60">{label}</div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
    </motion.div>
  )
}

