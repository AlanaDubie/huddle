import { useEffect, useState } from 'react'
import { supabase } from './utils/supabase'
import './App.css'

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
}

function GoogleMark() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" className="google-mark"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.5v-5.3H5.8a20 20 0 0 0 0 18.1l6.8-5.3Z"/><path fill="#EA4335" d="M24 11.8c3 0 5.7 1 7.8 3.1l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 14.9l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"/></svg>
}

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
    if (error) setNotice(error.message)
    else setNotice('You are logged out.')
  }

  if (authLoading) return <main className="session-loading">Loading your Huddle session…</main>

  if (user && !isReset) {
    return (
      <main className="signed-in-screen">
        <div className="signed-in-card">
          <a className="brand signed-in-brand" href="#home" aria-label="Huddle home"><BrandMark />huddle</a>
          <div className="eyebrow form-eyebrow">YOU’RE IN</div>
          <h1>Good to see you.</h1>
          <p>Signed in as <strong>{user.user_metadata?.full_name || user.email}</strong></p>
          <button className="submit-button" type="button" onClick={handleSignOut}>Log out <span aria-hidden="true">→</span></button>
          {notice && <p className="notice" role="status">{notice}</p>}
        </div>
      </main>
    )
  }

  const heading = isReset ? 'Choose a new password' : isSignup ? 'Create your account' : 'Welcome back'

  return (
    <main className="auth-shell">
      <section className="welcome-panel" aria-label="About Huddle">
        <div className="welcome-top"><a className="brand" href="#home" aria-label="Huddle home"><BrandMark />huddle</a><span className="top-note">A little closer, every day.</span></div>
        <div className="welcome-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR PEOPLE, IN ONE PLACE</div>
          <h1>Good things<br />happen <em>together.</em></h1>
          <p className="welcome-copy">A calmer space to catch up, share the little things, and make time for the people who matter.</p>
          <div className="community-card">
            <div className="avatar-stack" aria-hidden="true"><span className="avatar avatar-one">J</span><span className="avatar avatar-two">M</span><span className="avatar avatar-three">A</span><span className="avatar avatar-four">+</span></div>
            <div><strong>Make room for your people</strong><span>Come as you are. Stay a little.</span></div>
            <span className="sparkle" aria-hidden="true">✳</span>
          </div>
        </div>
        <div className="welcome-footer"><span>Small moments. Stronger bonds.</span><span>© 2025 Huddle</span></div>
        <div className="decor decor-one" /><div className="decor decor-two" />
      </section>

      <section className="form-panel" aria-label={heading}>
        <div className="mobile-brand"><a className="brand" href="#home" aria-label="Huddle home"><BrandMark />huddle</a></div>
        <div className="form-wrap">
          <div className="form-heading"><div className="eyebrow form-eyebrow">{isReset ? 'ACCOUNT RECOVERY' : isSignup ? 'A GOOD PLACE TO BEGIN' : 'WELCOME BACK'}</div><h2>{heading}</h2><p>{isReset ? 'Use a strong password you have not used here before.' : isSignup ? 'Start making more time for your people.' : 'Pick up right where your people are.'}</p></div>

          {!isReset && <button className="google-button" type="button" onClick={handleGoogleSignIn} disabled={busy}><GoogleMark /><span>Continue with Google</span></button>}
          {!isReset && <div className="divider"><span />or continue with email<span /></div>}

          <form onSubmit={handleSubmit}>
            {isSignup && <label className="field"><span>Your name</span><input name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" required /></label>}
            {!isReset && <label className="field"><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>}
            <label className="field"><span>{isReset ? 'New password' : 'Password'}</span><div className="password-wrap"><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={isReset || isSignup ? 'new-password' : 'current-password'} placeholder="At least 8 characters" minLength={8} required /><button type="button" className="show-password" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
            {isSignup && <label className="terms"><input type="checkbox" required /><span>I agree to the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</span></label>}
            {!isSignup && !isReset && <div className="forgot-row"><a href="#reset" onClick={(event) => { event.preventDefault(); handlePasswordReset() }}>Forgot password?</a></div>}
            <button className="submit-button" type="submit" disabled={busy}>{busy ? 'Please wait…' : isReset ? 'Save new password' : isSignup ? 'Create account' : 'Log in'}<span aria-hidden="true">→</span></button>
          </form>
          {notice && <p className="notice" role="status">{notice}</p>}
          <p className="switch-mode">{isReset ? 'Remembered your password?' : isSignup ? 'Already have an account?' : 'New to Huddle?'} <button type="button" onClick={() => { setMode(isReset || isSignup ? 'login' : 'signup'); setNotice('') }}>{isReset || isSignup ? 'Log in' : 'Create an account'}</button></p>
          <div className="secure-note"><span className="lock-icon" aria-hidden="true">⌑</span><span>Your details stay yours. We’ll never share your personal information.</span></div>
        </div>
        <div className="form-footer"><a href="#help">Need a hand?</a><span>Made for the moments that matter <b>✳</b></span></div>
      </section>
    </main>
  )
}

export default App
