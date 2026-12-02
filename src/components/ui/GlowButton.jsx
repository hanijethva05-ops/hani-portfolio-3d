import styles from "./GlowButton.module.css";

export default function GlowButton({
  variant = "primary",
  href,
  onClick,
  disabled = false,
  children,
  ...rest
}) {
  const className = [styles.button, styles[variant], disabled ? styles.disabled : ""].join(" ");

  if (href && !disabled) {
    return (
      <a className={className} href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={disabled ? undefined : onClick}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </button>
  );
}