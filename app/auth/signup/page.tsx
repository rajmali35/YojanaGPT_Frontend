import SignupForm from '@/components/auth/SignupForm'

export const metadata = {
  title: 'Sign Up - ChatBot',
  description: 'Create a new account',
}

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-muted-foreground">Join us to start chatting</p>
        </div>
        <SignupForm />
      </div>
    </div>
  )
}
