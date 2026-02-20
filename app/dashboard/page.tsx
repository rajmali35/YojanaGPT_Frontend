'use client'

import ProtectedRoute from '@/components/common/ProtectedRoute'
import Sidebar from '@/components/dashboard/Sidebar'
import Header from '@/components/dashboard/Header'
import ChatWindow from '@/components/dashboard/ChatWindow'
import ChatInput from '@/components/dashboard/ChatInput'

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        {/* Sidebar */}
        <div className="w-64 hidden md:flex flex-col border-r">
          <Sidebar />
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <Header />
          <ChatWindow />
          <ChatInput />
        </div>
      </div>
    </ProtectedRoute>
  )
}
