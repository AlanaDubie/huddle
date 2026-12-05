const variants = {
  default: 'border-transparent bg-primary text-primary-foreground',
  open: 'border-transparent bg-aurora/15 text-aurora',
  full: 'border-transparent bg-muted text-muted-foreground',
  wanted: 'border-transparent bg-krill/15 text-blush',
  tag: 'border-transparent bg-muted text-foreground',
  outline: 'border-border bg-transparent text-foreground',
}

export default function Badge({ variant = 'default', className = '', children, ...props }) {
  return (
    <span className={`inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-xs font-semibold leading-none transition-colors ${variants[variant] || variants.default} ${className}`} {...props}>
      {children}
    </span>
  )
}
