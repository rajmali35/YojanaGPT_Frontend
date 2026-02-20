const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000'

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
}

export const apiCall = async <T,>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
    ...(token && { Authorization: `Bearer ${token}` }),
  }

  const response = await fetch(url, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }))
    throw new Error(error.message || `API error: ${response.status}`)
  }

  return response.json()
}

// Response shapes
export interface AuthResult {
  token: string
  user: Record<string, any>
}

export interface ChatResult {
  id: string
  title?: string
  createdAt?: string
  messages?: Array<Record<string, any>>
}

export interface MessageResult {
  id: string
  content?: string
  timestamp?: string
}

// Auth API calls
export const authApi = {
  signup: (email: string, password: string, name: string) =>
    apiCall<AuthResult>('/api/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),

  login: (email: string, password: string) =>
    apiCall<AuthResult>('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
}

// Chat API calls
export const chatApi = {
  createChat: () =>
    apiCall<ChatResult>('/api/chat', {
      method: 'POST',
    }),

  getChats: () =>
    apiCall<ChatResult[]>('/api/chat', {
      method: 'GET',
    }),

  getChat: (chatId: string) =>
    apiCall<ChatResult>(`/api/chat/${chatId}`, {
      method: 'GET',
    }),

  deleteChat: (chatId: string) =>
    apiCall<void>(`/api/chat/${chatId}`, {
      method: 'DELETE',
    }),

  sendMessage: (chatId: string, content: string) =>
    apiCall<MessageResult>(`/api/chat/${chatId}/message`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    }),
}
