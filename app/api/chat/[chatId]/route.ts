import { NextResponse } from 'next/server'

if (!(globalThis as any).__CHATS) (globalThis as any).__CHATS = []
const chats: Array<any> = (globalThis as any).__CHATS

export async function GET(_req: Request, context: any) {
  const params = typeof context?.params?.then === 'function' ? await context.params : context.params
  const chatId = params?.chatId
  const chat = chats.find((c: any) => c.id === chatId)
  if (!chat) return NextResponse.json({ message: 'Chat not found' }, { status: 404 })
  return NextResponse.json(chat)
}

export async function DELETE(_req: Request, context: any) {
  const params = typeof context?.params?.then === 'function' ? await context.params : context.params
  const chatId = params?.chatId
  const idx = chats.findIndex((c: any) => c.id === chatId)
  if (idx === -1) return NextResponse.json({ message: 'Chat not found' }, { status: 404 })
  chats.splice(idx, 1)
  return NextResponse.json({ success: true })
}
