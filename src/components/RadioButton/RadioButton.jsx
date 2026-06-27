import { memo, useId } from 'react'
import styles from './RadioButton.module.css'

function RadioButton({ label, id, ...props }) {
  const generatedId = useId()
  const radioId = id || generatedId

  return (
    <label className={styles.option} htmlFor={radioId}>
      <input id={radioId} className={styles.input} type="radio" {...props} />
      <span className={styles.visual} aria-hidden="true" />
      <span>{label}</span>
    </label>
  )
}

export default memo(RadioButton)
