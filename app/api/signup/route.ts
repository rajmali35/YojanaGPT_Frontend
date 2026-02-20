import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, password, name } = body

    if (!email || !password || !name) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    // Mock user creation
    const user = {
      id: `user-${Date.now()}`,
      email,
      name,
    }

    const token = `mock-token-${Date.now()}`

    return NextResponse.json({ token, user })
  } catch (err) {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 })
  }
}
