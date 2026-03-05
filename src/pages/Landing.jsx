import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page } from '../components/Common/Page.jsx'
import { Button } from '../components/Common/Button.jsx'
import { HeroScene } from '../components/3D/HeroScene.jsx'
import { Accordion } from '../components/Common/Accordion.jsx'
import { StatCard } from '../components/Cards/StatCard.jsx'
import { ServiceCard } from '../components/Cards/ServiceCard.jsx'

const services = [
  {
    title: 'AI Disease Awareness Chatbot',
    desc: 'Ask questions, get evidence-based guidance, and detect emergency warning signs.'
  },
  { title: 'Unified Patient Dashboard', desc: 'Vitals, records, appointments, and medication tracking in one place.' },
  { title: 'Disease Surveillance', desc: 'Hotspots, trends, and outbreak alerts with interactive 3D visualization.' },
  { title: 'Health Disparities Detection', desc: 'Detect gaps by geography and demographics with actionable recommendations.' }
]

const faqs = [
  {
    q: 'Is this a diagnostic tool?',
    a: 'No. It provides educational guidance and flags emergencies. Always consult a clinician for diagnosis.'
  },
  {
    q: 'How is my data protected?',
    a: 'JWT auth, role-based access, input validation, rate limiting, and secure defaults across the stack.'
  },
  {
    q: 'Can I run it locally?',
    a: 'Yes. The project includes example .env values, seed data, and scripts to run client + server.'
  }
]

export function Landing() {
  return (
    <Page>
      <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-balance text-4xl font-semibold text-white sm:text-5xl"
          >
            A modern, AI-driven public health system for prevention, response, and equity.
          </motion.h1>
          <p className="mt-4 max-w-xl text-pretty text-base text-white/75">
            Prani Mitra connects patients, providers, and public health teams with a unified dashboard, real-time
            surveillance, and an AI awareness assistant.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/chatbot">
              <Button>Try the Chatbot</Button>
            </Link>
            <Link to="/surveillance">
              <Button variant="ghost">Explore Surveillance</Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <StatCard label="Avg. response time" value="~1s" />
            <StatCard label="Live metrics" value="Vitals + Trends" />
            <StatCard label="Security" value="JWT + RBAC" />
          </div>
        </div>

        <HeroScene />
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-white">Services</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {services.map((s) => (
            <ServiceCard key={s.title} title={s.title} desc={s.desc} />
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-4 rounded-card bg-white/5 p-6 ring-1 ring-white/10 md:grid-cols-3">
        <div>
          <div className="text-sm font-semibold text-secondary">Testimonials</div>
          <div className="mt-2 text-xl font-semibold text-white">Designed for real public health workflows.</div>
          <p className="mt-2 text-sm text-white/70">
            A fast demo dataset is included so you can validate end-to-end flows in minutes.
          </p>
        </div>
        <Quote
          name="Epidemiology Team"
          quote="Hotspots + alerts made it easy to share an outbreak summary with stakeholders."
        />
        <Quote name="Patient Advocate" quote="The dashboard feels calm, clear, and easy to use on mobile." />
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 className="text-2xl font-semibold text-white">FAQ</h2>
          <div className="mt-4">
            <Accordion items={faqs} />
          </div>
        </div>
        <div className="rounded-card bg-white/5 p-6 ring-1 ring-white/10">
          <div className="text-sm font-semibold text-secondary">Ready to start?</div>
          <div className="mt-2 text-xl font-semibold text-white">Create an account and open your dashboard.</div>
          <p className="mt-2 text-sm text-white/70">
            Use the included seed users (admin/patient/doctor) or register your own.
          </p>
          <div className="mt-5 flex gap-3">
            <Link to="/auth/signup">
              <Button>Sign up</Button>
            </Link>
            <Link to="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
          </div>
        </div>
      </section>
    </Page>
  )
}

function Quote({ name, quote }) {
  return (
    <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
      <div className="text-sm font-semibold text-white">{name}</div>
      <p className="mt-2 text-sm text-white/75">“{quote}”</p>
    </div>
  )
}

