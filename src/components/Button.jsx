export function Button({
  variant = 'primary',
  href,
  onClick,
  children,
  icon: Icon,
  external = false,
  type = 'button',
}) {
  const className = `btn btn--${variant}`;

  if (href) {
    return (
      <a
        className={className}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        <span>{children}</span>
        {Icon && <Icon size={16} aria-hidden="true" />}
      </a>
    );
  }

  return (
    <button className={className} type={type} onClick={onClick}>
      <span>{children}</span>
      {Icon && <Icon size={16} aria-hidden="true" />}
    </button>
  );
}
