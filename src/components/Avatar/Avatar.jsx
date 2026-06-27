import { memo } from 'react'
import { HiCamera } from 'react-icons/hi2'
import styles from './Avatar.module.css'

function Avatar({ name = 'Marry Doe' }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className={styles.avatar} aria-label={`${name} profile photo`}>
      <span>{initials}</span>
      <span className={styles.camera} aria-hidden="true">
        <HiCamera />
      </span>
    </div>
  )
}

export default memo(Avatar)
