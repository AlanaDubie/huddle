const variants = {
  default: 'bg-primary text-primary-foreground shadow-pop hover:brightness-105 active:translate-y-[3px] active:shadow-none',
  destructive: 'bg-destructive text-snow hover:brightness-110',
  outline: 'border border-input bg-card text-foreground shadow-sm hover:border-frost hover:bg-accent',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-accent',
  ghost: 'text-foreground hover:bg-accent',
  link: 'text-beak underline-offset-4 hover:underline',
  snow: 'bg-snow text-background shadow-pop hover:brightness-95',
}

const sizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 rounded-xl px-3 text-xs',
  lg: 'h-12 rounded-2xl px-7 text-base',
  icon: 'size-10',
}

export default function Button({ variant = 'default', size = 'default', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0 ${variants[variant] || variants.default} ${sizes[size] || sizes.default} ${className}`}
      {...props}
    />
  )
}
