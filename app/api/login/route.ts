import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ message: 'Missing credentials' }, { status: 400 })
    }

    // Mock login — in a real app you'd validate credentials
    const user = {
      id: `user-${Date.now()}`,
      email,
      name: email.split('@')[0],
    }

    const token = `mock-token-${Date.now()}`

    return NextResponse.json({ token, user })
  } catch (err) {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 })
  }
}
