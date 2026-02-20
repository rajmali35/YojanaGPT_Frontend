'use client'

import { useState } from 'react'
import { useChat } from '@/context/ChatContext'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Send, AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function ChatInput() {
  const { currentChat, sendMessage, isLoading, error, clearError } = useChat()
  const [input, setInput] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim() || !currentChat || isLoading) return

    const message = input.trim()
    setInput('')
    clearError()

    try {
      await sendMessage(message)
    } catch (err) {
      console.error('Failed to send message:', err)
      // Re-populate input if send failed
      setInput(message)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit(e as unknown as React.FormEvent)
    }
  }

  if (!currentChat) {
    return null
  }

  return (
    <form onSubmit={handleSubmit} className="border-t bg-background p-4 space-y-3">
      {error && (
        <Alert variant="destructive" className="py-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">{error}</AlertDescription>
        </Alert>
      )}
      <div className="flex gap-3">
        <Textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message... (Ctrl+Enter to send)"
          disabled={isLoading}
          className="resize-none max-h-32"
          rows={3}
        />
        <Button
          type="submit"
          disabled={!input.trim() || isLoading}
          size="icon"
          className="h-full"
          title="Send message (Ctrl+Enter)"
        >
          <Send className="w-4 h-4" />
          <span className="sr-only">Send message</span>
        </Button>
      </div>
      <p className="text-xs text-muted-foreground text-right">
        Press Ctrl+Enter to send
      </p>
    </form>
  )
}
