export default function SpotlightCard({
  children,
  className = '',
  ...props
}) {
  return (
    <div className={`surface-card ${className}`} {...props}>
      {children}
    </div>
  )
}
