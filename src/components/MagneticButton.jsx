export default function MagneticButton({
  children,
  className = '',
  as = 'button',
  ...props
}) {
  const Tag = as
  return (
    <Tag
      className={`transition-colors duration-200 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
