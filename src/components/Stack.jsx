export function Stack({ items, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Built with">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg border-2 border-current/30 px-2.5 py-0.5 text-[0.9375rem] font-semibold"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
