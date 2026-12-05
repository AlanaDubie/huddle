import BrandMark from '../shared/BrandMark.jsx'
import GoogleMark from './GoogleMark.jsx'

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

  return (
    <main className="grid min-h-screen grid-cols-1 bg-huddle-bg md:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)]">
      <section className="relative isolate hidden flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_80%_10%,#593247_0%,transparent_40%),linear-gradient(135deg,#191720,#282333_58%,#3c2735)] px-[clamp(38px,5vw,78px)] py-[38px] text-[#f5f2f6] md:flex" aria-label="About Huddle">
        <div aria-hidden="true" className="absolute -right-[310px] top-[19%] -z-10 size-[600px] rounded-full border border-white/10 shadow-[0_0_0_48px_rgba(255,255,255,0.025),0_0_0_96px_rgba(255,255,255,0.025),0_0_0_144px_rgba(255,255,255,0.02)]" />
        <div className="flex items-center justify-between gap-5">
          <a className="inline-flex items-center gap-2.5 text-[22px] font-bold tracking-[-1px] text-inherit no-underline" href="#home" aria-label="Huddle home"><BrandMark className="[&>i:last-child]:!bg-[#edb778]" />huddle</a>
          <span className="text-xs tracking-wide text-white/70">Find your people. Build together.</span>
        </div>
        <div className="my-auto max-w-[540px] py-14">
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.16em] text-[#9fe4cb]"><span className="size-[7px] rounded-full bg-[#ff9b62] shadow-[0_0_0_4px_rgba(255,155,98,0.15)]" />IDEAS NEED A TEAM</div>
          <h1 className="my-6 font-display text-[clamp(48px,5.3vw,74px)] font-bold leading-[.99] tracking-[-2.5px] text-[#fff5f2]">Find your team.<br /><em className="font-semibold not-italic text-[#ffad7c]">Make it real.</em></h1>
          <p className="max-w-[390px] text-[15px] leading-[1.8] text-white/75">Meet collaborators at your event, find a project that fits, and make something together.</p>
          <div className="relative mt-12 flex w-fit items-center gap-4 rounded-xl border border-white/15 bg-white/[.08] px-4 py-3.5 backdrop-blur-md">
            <div className="flex pl-0.5" aria-hidden="true"><span className="grid size-[31px] place-items-center rounded-full border-2 border-[#38675c] bg-[#efd0aa] text-[11px] font-bold text-[#314b43]">J</span><span className="-ml-1 grid size-[31px] place-items-center rounded-full border-2 border-[#38675c] bg-[#c5d4c7] text-[11px] font-bold text-[#314b43]">M</span><span className="-ml-1 grid size-[31px] place-items-center rounded-full border-2 border-[#38675c] bg-[#e4a28b] text-[11px] font-bold text-[#314b43]">A</span></div>
            <div><strong className="block text-[11px] font-semibold">Find the people your project needs</strong><span className="mt-1 block text-[10px] text-white/65">One event. The right teammates.</span></div>
            <span className="absolute right-4 text-[17px] text-[#edbd85]" aria-hidden="true">✳</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] tracking-wide text-white/55"><span>Good ideas find their people.</span><span>© 2026 Huddle</span></div>
      </section>

      <section className="relative flex min-h-screen flex-col items-center justify-center bg-[#191720] px-6 py-7 text-[#f5f2f6] md:px-12" aria-label={heading}>
        <div className="mb-6 self-start text-[#f5f2f6] md:hidden"><a className="inline-flex items-center gap-2.5 text-xl font-bold tracking-[-1px] no-underline" href="#home" aria-label="Huddle home"><BrandMark className="[&>i:last-child]:!bg-[#ff9b62]" />huddle</a></div>
        <div className="my-auto w-full max-w-[390px] py-5">
          <div className="mb-7">
            <div className="text-[9px] font-bold tracking-[.16em] text-[#9fe4cb]">{isReset ? 'ACCOUNT RECOVERY' : isSignup ? 'A GOOD PLACE TO BEGIN' : 'WELCOME BACK'}</div>
            <h2 className="mb-1.5 mt-2 font-display text-[34px] font-semibold leading-tight tracking-[-.7px] text-[#f5f2f6]">{heading}</h2>
            <p className="text-[13px] text-[#aaa5b2]">{isReset ? 'Use a strong password you have not used here before.' : isSignup ? 'Create your profile and start finding your people.' : 'Sign in to pick up where your teams left off.'}</p>
          </div>

          {!isReset && <button className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#403d4a] bg-[#22212b] text-xs font-semibold text-[#f5f2f6] transition hover:border-[#6b6575] hover:bg-[#292632] disabled:cursor-wait disabled:opacity-65" type="button" onClick={onGoogleSignIn} disabled={busy}><GoogleMark /><span>Continue with Google</span></button>}
          {!isReset && <div className="my-5 flex items-center gap-3 text-[10px] text-[#898493]"><span className="h-px flex-1 bg-[#383541]" />or continue with email<span className="h-px flex-1 bg-[#383541]" /></div>}

          <form onSubmit={onSubmit}>
            {isSignup && <label className="mb-4 block text-[11px] font-semibold text-[#e2dfe7]"><span className="mb-1.5 block">Your name</span><input className="h-[45px] w-full rounded-xl border border-[#403d4a] bg-[#1d1b25] px-3 text-xs text-[#f5f2f6] outline-none transition placeholder:text-[#898493] focus:border-[#9fe4cb] focus:ring-[3px] focus:ring-[#9fe4cb]/15" name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" required /></label>}
            {!isReset && <label className="mb-4 block text-[11px] font-semibold text-[#e2dfe7]"><span className="mb-1.5 block">Email address</span><input className="h-[45px] w-full rounded-xl border border-[#403d4a] bg-[#1d1b25] px-3 text-xs text-[#f5f2f6] outline-none transition placeholder:text-[#898493] focus:border-[#9fe4cb] focus:ring-[3px] focus:ring-[#9fe4cb]/15" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>}
            <label className="mb-4 block text-[11px] font-semibold text-[#e2dfe7]"><span className="mb-1.5 block">{isReset ? 'New password' : 'Password'}</span><div className="relative"><input className="h-[45px] w-full rounded-xl border border-[#403d4a] bg-[#1d1b25] px-3 pr-14 text-xs text-[#f5f2f6] outline-none transition placeholder:text-[#898493] focus:border-[#9fe4cb] focus:ring-[3px] focus:ring-[#9fe4cb]/15" name="password" type={showPassword ? 'text' : 'password'} autoComplete={isReset || isSignup ? 'new-password' : 'current-password'} placeholder="At least 8 characters" minLength={8} required /><button className="absolute right-3 top-1/2 -translate-y-1/2 border-0 bg-transparent text-[10px] font-semibold text-[#9fe4cb]" type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
            {isSignup && <label className="mb-4 flex items-start gap-2 text-[10px] leading-relaxed text-[#aaa5b2]"><input className="mt-0.5 size-[13px] accent-[#ff9b62]" type="checkbox" required /><span>I agree to the <a className="font-semibold text-[#ffad7c] no-underline hover:underline" href="#terms">Terms</a> and <a className="font-semibold text-[#ffad7c] no-underline hover:underline" href="#privacy">Privacy Policy</a>.</span></label>}
            {!isSignup && !isReset && <div className="-mt-1.5 mb-4 text-right text-[10px]"><a className="font-semibold text-[#ffad7c] no-underline hover:underline" href="#reset" onClick={(event) => { event.preventDefault(); onPasswordReset() }}>Forgot password?</a></div>}
            <button className="flex h-[47px] w-full items-center justify-center gap-3 rounded-xl border-0 bg-[#ff9b62] text-xs font-bold text-[#302117] shadow-[0_4px_0_#bd6e49] transition hover:-translate-y-px hover:bg-[#ffad7c] disabled:cursor-wait disabled:opacity-65" type="submit" disabled={busy}>{busy ? 'Please wait…' : isReset ? 'Save new password' : isSignup ? 'Create account' : 'Log in'}<span className="text-[17px] leading-none" aria-hidden="true">→</span></button>
          </form>
          {notice && <p className="mt-3 rounded-xl border border-[#9fe4cb]/20 bg-[#25352f] px-3 py-2.5 text-[10px] leading-relaxed text-[#b8f1dc]" role="status">{notice}</p>}
          <p className="my-5 text-center text-[11px] text-[#aaa5b2]">{isReset ? 'Remembered your password?' : isSignup ? 'Already have an account?' : 'New to Huddle?'} <button className="border-0 bg-transparent pl-1 font-bold text-[#ffad7c]" type="button" onClick={() => onModeChange(isReset || isSignup ? 'login' : 'signup')}>{isReset || isSignup ? 'Log in' : 'Create an account'}</button></p>
          <div className="flex items-center justify-center gap-2 border-t border-[#383541] pt-4 text-center text-[9px] text-[#aaa5b2]"><span className="grid size-[15px] place-items-center rounded-full border border-[#625d6b] text-[11px] text-[#9fe4cb]" aria-hidden="true">⌑</span><span>Your profile helps teammates find you. Your sign-in stays private.</span></div>
        </div>
        <div className="flex w-full max-w-[390px] justify-between text-[9px] text-[#898493]"><a className="text-[#9fe4cb] no-underline" href="#help">Need a hand?</a><span className="text-right">Made for finding your next teammate <b className="pl-1 text-[#ff9b62]">✳</b></span></div>
      </section>
    </main>
  )
}
