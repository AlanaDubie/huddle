export default function BrandMark({ className = '' }) {
  return (
    <span aria-hidden="true" className={`huddle-mark grid grid-cols-2 grid-rows-2 gap-[3px] [transform:rotate(-8deg)] ${className}`}>
      <i className="block size-[10px] rounded-[4px_4px_2px_4px] bg-[#dba66d]" />
      <i className="block size-[10px] rounded-[4px_4px_4px_2px] bg-[#dba66d] opacity-80" />
      <i className="block size-[10px] rounded-[4px_2px_4px_4px] bg-[#dba66d] opacity-90" />
      <i className="block size-[10px] rounded-[4px_4px_2px_4px] bg-huddle-green" />
    </span>
  )
}
