import { memo } from 'react'
import styles from './Divider.module.css'

function Divider({ dotted = false }) {
  return <div className={dotted ? styles.dotted : styles.solid} aria-hidden="true" />
}

export default memo(Divider)
