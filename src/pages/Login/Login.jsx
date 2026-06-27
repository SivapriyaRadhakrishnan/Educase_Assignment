import { memo, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import TextField from '../../components/Input/TextField'
import { loginUser } from '../../utils/storage'
import shared from '../page.module.css'
import styles from './Login.module.css'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Login() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [authError, setAuthError] = useState('')

  const isValid = useMemo(
    () => emailPattern.test(values.email.trim()) && values.password.trim().length >= 6,
    [values],
  )

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setAuthError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isValid) {
      const user = loginUser(values.email, values.password)

      if (!user) {
        setAuthError('Invalid email or password.')
        return
      }

      navigate('/profile')
    }
  }

  return (
    <section className={`${shared.screen} ${styles.screen}`}>
      <form className={styles.content} onSubmit={handleSubmit} noValidate>
        <h1 className={shared.title}>
          Signin to your
          <br />
          PopX account
        </h1>
        <p className={`${shared.copy} ${styles.copy}`}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className={styles.fields}>
          <TextField
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email address"
            autoComplete="email"
            value={values.email}
            onChange={updateField}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={values.password}
            error={authError}
            onChange={updateField}
          />
        </div>

        <Button type="submit" disabled={!isValid}>
          Login
        </Button>
      </form>
    </section>
  )
}

export default memo(Login)
