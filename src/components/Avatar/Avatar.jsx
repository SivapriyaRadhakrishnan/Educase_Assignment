import { memo } from 'react'
import { HiCamera } from 'react-icons/hi2'
import styles from './Avatar.module.css'

function Avatar({ name = 'Marry Doe', image = '', onImageChange }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className={styles.wrapper}>
      <div className={styles.avatar} aria-label={`${name} profile photo`}>
        {image ? <img src={image} alt={`${name} profile`} /> : <span>{initials}</span>}
      </div>
      <label className={styles.camera} aria-label="Upload profile picture">
        <HiCamera />
        <input type="file" accept="image/*" onChange={onImageChange} />
      </label>
    </div>
  )
}

export default memo(Avatar)
