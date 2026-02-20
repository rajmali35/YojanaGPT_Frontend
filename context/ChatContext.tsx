'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'
import { chatApi } from '@/lib/api'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface Chat {
  id: string
  title: string
  createdAt: Date
  messages: Message[]
}

interface ChatContextType {
  chatHistory: Chat[]
  currentChat: Chat | null
  isLoading: boolean
  error: string | null
  createChat: () => Promise<void>
  deleteChat: (chatId: string) => Promise<void>
  selectChat: (chatId: string) => void
  sendMessage: (content: string) => Promise<void>
  clearError: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [chatHistory, setChatHistory] = useState<Chat[]>([])
  const [currentChat, setCurrentChat] = useState<Chat | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createChat = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const newChat = await chatApi.createChat()
      // normalize returned chat
      const chatData: Chat = {
        id: newChat.id,
        title: newChat.title || 'New Chat',
        createdAt: newChat.createdAt ? new Date(newChat.createdAt) : new Date(),
        messages: (newChat.messages || []).map((m: any) => ({
          id: m.id,
          role: m.role as 'user' | 'assistant',
          content: m.content,
          timestamp: m.timestamp ? new Date(m.timestamp) : new Date(),
        })),
      }

      setChatHistory(prev => [chatData, ...prev])
      setCurrentChat(chatData)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create chat'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const deleteChat = async (chatId: string) => {
    setIsLoading(true)
    setError(null)
    try {
      await chatApi.deleteChat(chatId)
      setChatHistory(prev => prev.filter(c => c.id !== chatId))
      if (currentChat?.id === chatId) {
        setCurrentChat(null)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete chat'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  
  const selectChat = (chatId: string) => {
    const chat = chatHistory.find(c => c.id === chatId)
    if (chat) {
      setCurrentChat(chat)
    }
  }

  const sendMessage = async (content: string) => {
    if (!currentChat) return;

    setIsLoading(true);
    setError(null);

    // Add user message instantly in UI
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };

    const updatedChat = {
      ...currentChat,
      messages: [...currentChat.messages, userMessage],
    };

    setCurrentChat(updatedChat);
    setChatHistory(prev =>
      prev.map(c => (c.id === currentChat.id ? updatedChat : c))
    );

    try {
      // 🔥 CALL YOUR FLASK BACKEND HERE
      const res = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: content }),
      });

      if (!res.ok) {
        throw new Error("Failed to connect to backend.");
      }

      const data = await res.json();

      const botReply = data.reply || "No response received.";

      const assistantMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        role: "assistant",
        content: botReply,
        timestamp: new Date(),
      };

      const finalChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, assistantMessage],
      };

      setCurrentChat(finalChat);
      setChatHistory(prev =>
        prev.map(c => (c.id === currentChat.id ? finalChat : c))
      );
    } catch (err) {
      console.error("Send message error:", err);

      // rollback last user message
      const rollbackChat = {
        ...updatedChat,
        messages: updatedChat.messages.slice(0, -1),
      };

      setCurrentChat(rollbackChat);
      setChatHistory(prev =>
        prev.map(c => (c.id === currentChat.id ? rollbackChat : c))
      );

      setError("Unable to connect to server.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null)
  }

  return (
    <ChatContext.Provider
      value={{
        chatHistory,
        currentChat,
        isLoading,
        error,
        createChat,
        deleteChat,
        selectChat,
        sendMessage,
        clearError,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error('useChat must be used within ChatProvider')
  }
  return context
}
