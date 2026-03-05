import React from 'react'
import { Page } from '../components/Common/Page.jsx'
import { ChatWindow } from '../components/ChatBot/ChatWindow.jsx'

export function ChatBot() {
  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Chatbot</h1>
        <p className="mt-2 text-sm text-white/70">AI-powered disease awareness and safety guidance.</p>
      </div>
      <ChatWindow />
    </Page>
  )
}

