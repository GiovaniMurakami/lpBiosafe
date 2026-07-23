export default function Brand({
  variant = 'default',
  size = 'md',
  href,
  className = '',
  onClick,
}) {
  const classes = `brand brand-${variant} brand-${size} ${className}`.trim()

  const content = (
    <>
      <img src="/biosafe-shield.png" alt="" className="brand-icon" />
      <span className="brand-text">
        <span className="brand-name">
          BioSafe<span>Pest</span>
        </span>
        <span className="brand-tag">Controle de Pragas</span>
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} aria-label="BioSafe Pest">
        {content}
      </a>
    )
  }

  return (
    <div className={classes} aria-label="BioSafe Pest">
      {content}
    </div>
  )
}
