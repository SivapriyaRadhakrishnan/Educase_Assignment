import { memo } from 'react'
import styles from './Button.module.css'

function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
  ...props
}) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${className}`.trim()}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
      {...props}
    >
      {children}
    </button>
  )
}

export default memo(Button)
