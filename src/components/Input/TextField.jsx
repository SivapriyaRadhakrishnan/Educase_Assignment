import { memo, useId } from 'react'
import styles from './TextField.module.css'

function TextField({
  label,
  error,
  className = '',
  required = false,
  id,
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const errorId = `${inputId}-error`

  return (
    <div className={`${styles.field} ${className}`.trim()}>
      <div className={`${styles.control} ${error ? styles.invalid : ''}`}>
        <input
          id={inputId}
          className={styles.input}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          required={required}
          {...props}
        />
        <label className={styles.label} htmlFor={inputId}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </label>
      </div>
      {error ? (
        <p className={styles.error} id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default memo(TextField)
