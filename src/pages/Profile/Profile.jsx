import { memo, useState } from 'react'
import { HiArrowRightOnRectangle } from 'react-icons/hi2'
import { Navigate, useNavigate } from 'react-router-dom'
import Avatar from '../../components/Avatar/Avatar'
import Divider from '../../components/Divider/Divider'
import Header from '../../components/Header/Header'
import { getCurrentUser, logoutUser, updateCurrentUser } from '../../utils/storage'
import shared from '../page.module.css'
import styles from './Profile.module.css'

function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => getCurrentUser())

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]

    if (!file || !file.type.startsWith('image/')) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const updatedUser = updateCurrentUser({ profileImage: reader.result })
      setUser(updatedUser)
    }
    reader.readAsDataURL(file)
  }

  const handleLogout = () => {
    logoutUser()
    navigate('/login', { replace: true })
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <section className={`${shared.screen} ${styles.screen}`}>
      <Header title="Account Settings" />
      <Divider />

      <div className={styles.body}>
        <button className={styles.logout} type="button" aria-label="Logout" onClick={handleLogout}>
          <HiArrowRightOnRectangle />
        </button>

        <div className={styles.profile}>
          <Avatar name={user.fullName} image={user.profileImage} onImageChange={handleImageChange} />
          <div className={styles.identity}>
            <h2>{user.fullName}</h2>
            <p>{user.email}</p>
            <dl className={styles.meta}>
              <div>
                <dt>Company</dt>
                <dd>{user.company || 'Not provided'}</dd>
              </div>
              <div>
                <dt>Agency</dt>
                <dd>{user.agency === 'yes' ? 'Yes' : 'No'}</dd>
              </div>
            </dl>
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
