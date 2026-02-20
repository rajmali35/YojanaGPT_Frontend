'use client'

import { useChat } from '@/context/ChatContext'

export default function Header() {
  const { currentChat } = useChat()

  return (
    <div className="border-b p-4">
      <h2 className="text-lg font-semibold">
        {currentChat?.title || 'Chat'}
      </h2>
    </div>
  )
}
