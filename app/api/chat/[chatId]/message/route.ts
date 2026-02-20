import { NextResponse } from 'next/server'

// Access the shared global chat store
if (!(globalThis as any).__CHATS) (globalThis as any).__CHATS = []
const chats: Array<any> = (globalThis as any).__CHATS

export async function POST(req: Request, context: any) {
  try {
    // context.params can be a Promise in some Next dev type helpers
    const params = typeof context?.params?.then === 'function' ? await context.params : context.params
    const chatId = params?.chatId
    const body = await req.json()
    const { content } = body

    if (!content) {
      return NextResponse.json({ message: 'Missing message content' }, { status: 400 })
    }

    const chat = chats.find((c: any) => c.id === chatId)
    if (!chat) {
      return NextResponse.json({ message: 'Chat not found' }, { status: 404 })
    }

    // Append user message
    const userMsg = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    }
    chat.messages.push(userMsg)

    // Mock assistant reply
    const assistantMsg = {
      id: `msg-${Date.now()}-assistant`,
      role: 'assistant',
      content: `Echo: ${content}`,
      timestamp: new Date().toISOString(),
    }
    chat.messages.push(assistantMsg)

    return NextResponse.json(assistantMsg)
  } catch (err) {
    return NextResponse.json({ message: 'Failed to post message' }, { status: 500 })
  }
}
