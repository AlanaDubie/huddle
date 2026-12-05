import GoogleMark from './GoogleMark.jsx'
import './AuthPage.css'

export default function AuthPage({
  isSignup,
  isReset,
  showPassword,
  setShowPassword,
  notice,
  email,
  setEmail,
  busy,
  onSubmit,
  onGoogleSignIn,
  onPasswordReset,
  onModeChange,
}) {
  const heading = isReset ? 'Choose a new password' : isSignup ? 'Create your account' : 'Welcome back'
  const features = [
    ['♧', 'Find a crew', 'Meet people who have the skills your project needs.'],
    ['#', 'Make a huddle', 'Keep your team’s plans and conversation together.'],
    ['▤', 'Build together', 'Share progress, ideas, and what comes next.'],
  ]

  return (
    <main className="auth-shell grid min-h-screen grid-cols-1 md:grid-cols-[minmax(0,1.16fr)_minmax(420px,0.84fr)]">
      <section className="auth-story relative flex flex-col overflow-hidden px-[clamp(24px,5vw,76px)] py-7 md:py-9" aria-label="About Huddle">
        <header className="flex items-center justify-between gap-4">
          <a className="huddle-wordmark inline-flex items-center gap-2.5 text-[22px] font-bold no-underline" href="#home" aria-label="Huddle home"><img src="/penguin-icon.png" alt="" /><span>hud<span>dle</span></span></a>
          <span className="auth-header-note">A cozy place to make things together</span>
        </header>
        <div className="auth-hero relative mx-auto my-auto w-full max-w-[760px] py-12 text-center">
          <img className="auth-mascot mx-auto" src="/penguin-primary.png" alt="Huddle penguin mascot" />
          <h1 className="auth-hero-title">Find your <span>huddle.</span><br />Build something <em>together.</em></h1>
          <p className="auth-hero-copy">A cozy home for side projects. Find people who fit your project, join a crew, and make the idea real.</p>
          <div className="auth-feature-grid">
            {features.map(([icon, title, copy]) => <article className="auth-feature-card" key={title}><span className="auth-feature-icon" aria-hidden="true">{icon}</span><h2>{title}</h2><p>{copy}</p></article>)}
          </div>
        </div>
        <footer className="auth-story-footer"><span>Good ideas find their people.</span><span>© 2026 Huddle</span></footer>
      </section>

      <section className="auth-form-panel relative flex min-h-screen flex-col items-center justify-center px-6 py-7 md:px-12" aria-label={heading}>
        <div className="mb-6 self-start md:hidden"><a className="huddle-wordmark inline-flex items-center gap-2 text-xl font-bold tracking-[-1px] no-underline" href="#home" aria-label="Huddle home"><img src="/penguin-icon.png" alt="" /><span>hud<span>dle</span></span></a></div>
        <div className="my-auto w-full max-w-[390px] py-5">
          <div className="mb-7">
            <div className="auth-kicker">{isReset ? 'ACCOUNT RECOVERY' : isSignup ? 'A GOOD PLACE TO BEGIN' : 'WELCOME BACK'}</div>
            <h2 className="auth-form-heading">{heading}</h2>
            <p className="auth-form-copy">{isReset ? 'Use a strong password you have not used here before.' : isSignup ? 'Create your profile and start finding your people.' : 'Sign in to pick up where your teams left off.'}</p>
          </div>

          {!isReset && <button className="auth-google-button" type="button" onClick={onGoogleSignIn} disabled={busy}><GoogleMark /><span>Continue with Google</span></button>}
          {!isReset && <div className="auth-divider"><span />or continue with email<span /></div>}

          <form onSubmit={onSubmit}>
            {isSignup && <label><span>Your name</span><input name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" required /></label>}
            {!isReset && <label><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>}
            <label><span>{isReset ? 'New password' : 'Password'}</span><div><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={isReset || isSignup ? 'new-password' : 'current-password'} placeholder="At least 8 characters" minLength={8} required /><button type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
            {isSignup && <label className="auth-terms"><input type="checkbox" required /><span>I agree to the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</span></label>}
            {!isSignup && !isReset && <div className="auth-forgot"><a href="#reset" onClick={(event) => { event.preventDefault(); onPasswordReset() }}>Forgot password?</a></div>}
            <button className="auth-submit-button" type="submit" disabled={busy}>{busy ? 'Please wait…' : isReset ? 'Save new password' : isSignup ? 'Create account' : 'Log in'}<span aria-hidden="true">→</span></button>
          </form>
          {notice && <p className="auth-notice" role="status">{notice}</p>}
          <p className="auth-mode-switch">{isReset ? 'Remembered your password?' : isSignup ? 'Already have an account?' : 'New to Huddle?'} <button type="button" onClick={() => onModeChange(isReset || isSignup ? 'login' : 'signup')}>{isReset || isSignup ? 'Log in' : 'Create an account'}</button></p>
          <div className="auth-privacy-note"><span aria-hidden="true">◆</span><span>Your profile helps teammates find you. Your sign-in stays private.</span></div>
        </div>
        <div className="auth-form-footer"><a href="#help">Need a hand?</a><span>Made for finding your next teammate <b>◆</b></span></div>
      </section>
    </main>
  )
}
