/** Original mascot artwork and sizing behavior from Huddle's Lovable source. */
export default function Penguin({ size = 64, variant = 'auto', flippers = true, feet = true, className = '', title = 'Huddle penguin' }) {
  const compact = variant === 'auto' && (!flippers || size <= 48)
  const src = variant === 'flippers'
    ? '/penguin-flippers.png'
    : compact
      ? '/penguin-icon-border.png'
      : feet
        ? '/penguin-primary.png'
        : '/penguin-flippers.png'
  const ratio = variant === 'flippers' ? 129 / 171 : compact ? 139 / 138 : feet ? 138 / 171 : 129 / 171

  return (
    <img
      src={src}
      alt={title}
      className={`block shrink-0 object-contain ${className}`}
      style={{ width: size, height: size / ratio }}
    />
  )
}
