import LoginForm from '@/components/auth/LoginForm'

export const metadata = {
  title: 'Log In - ChatBot',
  description: 'Sign in to your account',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to continue chatting</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
