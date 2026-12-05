import { useEffect, useState } from 'react'
import { supabase } from './utils/supabase'
import AuthPage from './components/auth/AuthPage.jsx'
import HuddleWorkspace from './components/workspace/HuddleWorkspace.jsx'

function App() {
  const [mode, setMode] = useState('signup')
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const [email, setEmail] = useState('')
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const isSignup = mode === 'signup'
  const isReset = mode === 'reset'

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      if (event === 'PASSWORD_RECOVERY') {
        setMode('reset')
        setNotice('Choose a new password for your account.')
      }
      setAuthLoading(false)
    })

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setAuthLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setNotice('')
    setBusy(true)

    const form = new FormData(event.currentTarget)
    const password = form.get('password')
    let result

    if (isReset) {
      result = await supabase.auth.updateUser({ password })
      if (!result.error) {
        await supabase.auth.signOut()
        setMode('login')
        setNotice('Password updated. You can now log in with your new password.')
      }
    } else if (isSignup) {
      result = await supabase.auth.signUp({
        email: form.get('email'),
        password,
        options: {
          data: { full_name: form.get('name') },
          emailRedirectTo: window.location.origin,
        },
      })
      if (!result.error && !result.data.session) {
        setNotice('Check your inbox for a confirmation link to finish creating your account.')
      }
    } else {
      result = await supabase.auth.signInWithPassword({ email: form.get('email'), password })
    }

    if (result?.error) setNotice(result.error.message)
    setBusy(false)
  }

  async function handleGoogleSignIn() {
    setNotice('')
    setBusy(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) {
      setNotice(error.message)
      setBusy(false)
    }
  }

  async function handlePasswordReset() {
    if (!email.trim()) {
      setNotice('Enter your email address first, then choose “Forgot password?” again.')
      return
    }
    setBusy(true)
    setNotice('')
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    })
    setNotice(error ? error.message : 'If an account uses that email, a password reset link is on its way.')
    setBusy(false)
  }

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      setMode('login')
      setNotice('You’ve signed out. See you next time!')
    }
    return error
  }

  if (authLoading) return <main className="grid min-h-screen place-items-center bg-huddle-bg p-6 text-sm text-huddle-muted">Loading your Huddle session…</main>

  if (user && !isReset) {
    return <HuddleWorkspace user={user} onSignOut={handleSignOut} />
  }

  return (
    <AuthPage
      isSignup={isSignup}
      isReset={isReset}
      showPassword={showPassword}
      setShowPassword={setShowPassword}
      notice={notice}
      email={email}
      setEmail={setEmail}
      busy={busy}
      onSubmit={handleSubmit}
      onGoogleSignIn={handleGoogleSignIn}
      onPasswordReset={handlePasswordReset}
      onModeChange={(nextMode) => { setMode(nextMode); setNotice('') }}
    />
  )
}

export default App
