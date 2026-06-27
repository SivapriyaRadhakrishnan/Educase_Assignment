import { memo } from 'react'
import Avatar from '../../components/Avatar/Avatar'
import Divider from '../../components/Divider/Divider'
import Header from '../../components/Header/Header'
import shared from '../page.module.css'
import styles from './Profile.module.css'

function Profile() {
  return (
    <section className={`${shared.screen} ${styles.screen}`}>
      <Header title="Account Settings" />
      <Divider />

      <div className={styles.body}>
        <div className={styles.profile}>
          <Avatar name="Marry Doe" />
          <div className={styles.identity}>
            <h2>Marry Doe</h2>
            <p>marry@example.com</p>
          </div>
        </div>

        <p className={styles.description}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
        </p>

        <Divider dotted />
      </div>
    </section>
  )
}

export default memo(Profile)
