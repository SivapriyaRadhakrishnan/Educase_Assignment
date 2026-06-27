import { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import shared from '../page.module.css'
import styles from './Landing.module.css'

function Landing() {
  const navigate = useNavigate()

  return (
    <section className={`${shared.screen} ${styles.screen}`}>
      <div className={`${shared.content} ${styles.content}`}>
        <div>
          <h1 className={shared.title}>Welcome to PopX</h1>
          <p className={shared.copy}>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>
        </div>

        <div className={styles.actions}>
          <Button onClick={() => navigate('/signup')}>Create Account</Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </section>
  )
}

export default memo(Landing)
