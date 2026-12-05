export default function Dialog({ title, description, onClose, children, className = '' }) {
  return (
    <div className="workspace-overlay fixed inset-0 z-40 grid place-items-center bg-black/45 p-[18px]" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className={`workspace-dialog relative w-full max-w-[520px] overflow-y-auto rounded-2xl border border-huddle-line bg-huddle-surface p-6 ${className}`} role="dialog" aria-modal="true" aria-labelledby="workspace-dialog-title" onKeyDown={(event) => { if (event.key === 'Escape') onClose() }}>
        <button className="dialog-close absolute right-3.5 top-3.5 grid size-[30px] place-items-center rounded-full border border-huddle-line bg-huddle-surface" type="button" aria-label="Close dialog" onClick={onClose}>×</button>
        <h2 className="m-0 text-[25px] font-medium">{title}</h2>
        {description && <p className="dialog-description">{description}</p>}
        {children}
      </section>
    </div>
  )
}
