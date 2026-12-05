import { useEffect, useRef } from 'react'

export default function Dialog({ title, description, onClose, children, className = '', titleHidden = false }) {
  const dialogRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    const dialog = dialogRef.current
    document.body.style.overflow = 'hidden'
    const controls = [...(dialog?.querySelectorAll('button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])') || [])]
    const firstVisible = controls.find((element) => window.getComputedStyle(element).display !== 'none' && window.getComputedStyle(element).visibility !== 'hidden')
    firstVisible?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !dialog) return
      const focusable = [...dialog.querySelectorAll('button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])')]
        .filter((element) => !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!dialog.contains(document.activeElement)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [])

  return (
    <div className="workspace-overlay fixed inset-0 z-40 grid place-items-center bg-black/45 p-[18px]" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={dialogRef} className={`workspace-dialog relative w-full max-w-[520px] overflow-y-auto rounded-2xl border border-huddle-line bg-huddle-surface p-6 ${className}`} role="dialog" aria-modal="true" aria-labelledby="workspace-dialog-title">
        <button className="dialog-close absolute right-3.5 top-3.5 grid size-[30px] place-items-center rounded-full border border-huddle-line bg-huddle-surface" type="button" aria-label="Close dialog" onClick={onClose}>×</button>
        <h2 id="workspace-dialog-title" className={`m-0 text-[25px] font-medium ${titleHidden ? 'sr-only' : ''}`}>{title}</h2>
        {description && <p className={`dialog-description ${titleHidden ? 'sr-only' : ''}`}>{description}</p>}
        {children}
      </section>
    </div>
  )
}
