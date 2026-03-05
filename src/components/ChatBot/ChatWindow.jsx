import React, { useEffect, useRef, useState } from 'react'
import { SendHorizonal } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '../Common/Button.jsx'
import { chatbotService } from '../../services/chatbot.js'
import { useAuth } from '../../context/AuthContext.jsx'

export function ChatWindow() {
  const { user } = useAuth()
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'bot',
      text: 'Hi! I’m Prani Mitra. Ask about symptoms, prevention, or a disease. If you describe emergency symptoms, I’ll flag it.'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    async function loadHistory() {
      if (!user?._id) return
      try {
        const res = await chatbotService.getHistory(user._id)
        if (res?.history?.length) {
          setMessages((prev) => [
            prev[0],
            ...res.history.flatMap((h) => [
              { id: `u-${h._id}`, role: 'user', text: h.message },
              { id: `b-${h._id}`, role: 'bot', text: h.response }
            ])
          ])
        }
      } catch {
        // History is optional for non-auth users; silently ignore.
      }
    }
    loadHistory()
  }, [user?._id])

  async function onSend(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'user', text }])
    setInput('')
    setLoading(true)

    try {
      const res = await chatbotService.sendMessage({ message: text })
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: 'bot',
          text: res?.response || 'Sorry — I had trouble responding. Please try again.'
        }
      ])
    } catch (err) {
      const msg = err?.response?.data?.message || 'Chatbot error. Please try again.'
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'bot', text: msg }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
      <div className="overflow-hidden rounded-card bg-white/5 ring-1 ring-white/10 shadow-heavy">
        <div className="border-b border-white/10 px-4 py-3">
          <div className="text-sm font-semibold text-white">Disease Awareness Chatbot</div>
          <div className="text-xs text-white/60">Educational guidance; flags emergency warning signs.</div>
        </div>

        <div className="h-[440px] overflow-y-auto px-4 py-4">
          <div className="space-y-3">
            {messages.map((m) => (
              <MessageBubble key={m.id} role={m.role} text={m.text} />
            ))}

            {loading ? <TypingBubble /> : null}
            <div ref={endRef} />
          </div>
        </div>

        <form onSubmit={onSend} className="border-t border-white/10 p-3">
          <div className="flex gap-2">
            <label className="sr-only" htmlFor="chat-input">
              Message
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe symptoms, ask about a disease, or request prevention tips…"
              className="w-full rounded-md bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
            />
            <Button type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              <SendHorizonal className="h-4 w-4" aria-hidden="true" />
              Send
            </Button>
          </div>
        </form>
      </div>

      <aside className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
        <div className="text-sm font-semibold text-white">Safety note</div>
        <p className="mt-2 text-sm text-white/70">
          If you have severe chest pain, trouble breathing, confusion, blue lips/face, or loss of consciousness, seek
          emergency care immediately.
        </p>
        <div className="mt-4 rounded-card bg-accent/15 p-3 ring-1 ring-accent/25">
          <div className="text-xs font-semibold text-accent">Emergency detection</div>
          <p className="mt-1 text-sm text-white/75">
            The backend flags emergency intent and can trigger an outbreak/critical alert workflow.
          </p>
        </div>
      </aside>
    </div>
  )
}

function MessageBubble({ role, text }) {
  const isUser = role === 'user'
  return (
    <div className={isUser ? 'flex justify-end' : 'flex justify-start'}>
      <div
        className={[
          'max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-medium ring-1',
          isUser ? 'bg-primary/25 text-white ring-primary/30' : 'bg-white/5 text-white/85 ring-white/10'
        ].join(' ')}
        aria-label={isUser ? 'User message' : 'Chatbot message'}
      >
        {text}
      </div>
    </div>
  )
}

function TypingBubble() {
  return (
    <div className="flex justify-start">
      <div className="inline-flex items-center gap-1 rounded-2xl bg-white/5 px-4 py-2 text-sm text-white/70 ring-1 ring-white/10">
        <Dot delay={0} />
        <Dot delay={0.12} />
        <Dot delay={0.24} />
      </div>
    </div>
  )
}

function Dot({ delay }) {
  return (
    <motion.span
      className="inline-block h-1.5 w-1.5 rounded-full bg-secondary/90"
      animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

