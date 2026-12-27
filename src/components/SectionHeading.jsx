export default function SectionHeading({ label, title, small = false, className = 'rv', children }) {
  return (
    <div className={`heading ${className}`}>
      <span className="label">{label}</span>
      <h2 className={small ? 'title title-sm' : 'title'}>{title}</h2>
      {children}
    </div>
  )
}
