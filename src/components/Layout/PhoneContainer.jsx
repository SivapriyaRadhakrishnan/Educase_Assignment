import { memo } from 'react'
import styles from './PhoneContainer.module.css'

function PhoneContainer({ children }) {
  return (
    <main className={styles.viewport}>
      <section className={styles.phone} aria-label="PopX mobile app">
        {children}
      </section>
    </main>
  )
}

export default memo(PhoneContainer)
