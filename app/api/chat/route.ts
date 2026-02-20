import { NextResponse } from 'next/server'

// Simple global in-memory store for dev only (resets on server restart)
// Use globalThis so other API route modules can access the same store.
if (!(globalThis as any).__CHATS) (globalThis as any).__CHATS = []
const chats: Array<any> = (globalThis as any).__CHATS

export async function GET() {
  return NextResponse.json(chats)
}

export async function POST(req: Request) {
  try {
    const now = Date.now()
    const newChat = {
      id: `chat-${now}`,
      title: `Chat ${chats.length + 1}`,
      createdAt: new Date().toISOString(),
      messages: [],
    }
    // mutate shared array instead of reassigning
    chats.unshift(newChat)
    return NextResponse.json(newChat)
  } catch (err) {
    return NextResponse.json({ message: 'Failed to create chat' }, { status: 500 })
  }
}
