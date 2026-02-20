'use client'

import { useChat } from '@/context/ChatContext'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useEffect, useRef } from 'react'

export default function ChatWindow() {
  const { currentChat, isLoading } = useChat()
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [currentChat?.messages])

  if (!currentChat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-background to-muted/50">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">No chat selected</h2>
          <p className="text-muted-foreground">Create or select a chat to start messaging</p>
        </div>
      </div>
    )
  }

  return (
    <ScrollArea className="flex-1 bg-background">
      <div className="p-4 md:p-6 space-y-4 max-w-4xl mx-auto">
        {currentChat.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center py-12">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Start a conversation</h3>
              <p className="text-sm text-muted-foreground">Type a message below to begin</p>
            </div>
          </div>
        ) : (
          <>
            {currentChat.messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs sm:max-w-md md:max-w-lg px-4 py-2 rounded-lg break-words ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted text-muted-foreground rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  <p className={`text-xs mt-2 ${
                    message.role === 'user'
                      ? 'opacity-70'
                      : 'opacity-60 text-muted-foreground'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={scrollRef} />
      </div>
    </ScrollArea>
  )
}
