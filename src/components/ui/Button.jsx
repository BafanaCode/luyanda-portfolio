/** Shared button/link styling. Renders an <a> when `href` is given, otherwise a <button>. */
export default function Button({
  href,
  variant = 'primary',
  icon: Icon,
  external = false,
  download,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn--${variant} ${disabled ? 'is-disabled' : ''} ${className}`.trim();
  const content = (
    <>
      {Icon && <Icon size={18} aria-hidden="true" />}
      <span>{children}</span>
    </>
  );

  if (!href || disabled) {
    return (
      <button type="button" className={classes} disabled={disabled} {...rest}>
        {content}
      </button>
    );
  }

  return (
    <a
      className={classes}
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {content}
    </a>
  );
}
