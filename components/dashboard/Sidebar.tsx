'use client'

import { useChat } from '@/context/ChatContext'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Plus, LogOut, Trash2, Search } from 'lucide-react'
import { useState, useMemo } from 'react'
import { Input } from '@/components/ui/input'

export default function Sidebar() {
  const { chatHistory, currentChat, createChat, deleteChat, selectChat } = useChat()
  const { user, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredChats = useMemo(() => {
    return chatHistory.filter(chat =>
      chat.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [chatHistory, searchQuery])

  const handleNewChat = async () => {
    try {
      await createChat()
    } catch (err) {
      console.error('Failed to create chat:', err)
    }
  }

  const handleDeleteChat = async (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation()
    try {
      await deleteChat(chatId)
    } catch (err) {
      console.error('Failed to delete chat:', err)
    }
  }

  return (
    <div className="flex flex-col h-full w-full bg-card border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border space-y-3">
        <Button
          onClick={handleNewChat}
          className="w-full justify-center gap-2 font-medium"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </Button>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-9 h-8 text-sm"
          />
        </div>
      </div>

      {/* Chat History */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {filteredChats.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-6">
              {searchQuery ? 'No chats found' : 'No chats yet'}
            </p>
          ) : (
            filteredChats.map(chat => (
              <div
                key={chat.id}
                onClick={() => selectChat(chat.id)}
                className={`group flex items-center gap-2 p-2 rounded-md cursor-pointer transition-all ${
                  currentChat?.id === chat.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted text-foreground'
                }`}
              >
                <span className="flex-1 truncate text-sm leading-snug">{chat.title}</span>
                <button
                  onClick={e => handleDeleteChat(e, chat.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/20 rounded transition-opacity flex-shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5 text-destructive" />
                </button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* User Section */}
      <div className="p-4 border-t border-border space-y-3 bg-muted/30">
        {user && (
          <div className="px-2">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
        )}
        <Button
          onClick={logout}
          variant="outline"
          className="w-full justify-start gap-2"
          size="sm"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Logout</span>
        </Button>
      </div>
    </div>
  )
}
