import { memo, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import TextField from '../../components/Input/TextField'
import RadioButton from '../../components/RadioButton/RadioButton'
import { registerUser, setCurrentSession } from '../../utils/storage'
import shared from '../page.module.css'
import styles from './Signup.module.css'

const initialValues = {
  fullName: '',
  phone: '',
  email: '',
  password: '',
  company: '',
  agency: 'yes',
}

const validators = {
  fullName: (value) => (value.trim() ? '' : 'Full name is required'),
  phone: (value) =>
    /^\+?[0-9]{10,14}$/.test(value.trim().replace(/[\s-]/g, ''))
      ? ''
      : 'Enter a valid phone number',
  email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email'),
  password: (value) => (value.length >= 6 ? '' : 'Password must be at least 6 characters'),
}

function Signup() {
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const errors = useMemo(
    () =>
      Object.entries(validators).reduce((result, [field, validate]) => {
        const message = validate(values[field])
        return message ? { ...result, [field]: message } : result
      }, {}),
    [values],
  )

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setFormError('')
  }

  const markTouched = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }))
  }

  const getError = (field) => (submitted || touched[field] ? errors[field] : '')

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormError('')

    if (Object.keys(errors).length === 0) {
      const result = registerUser(values)

      if (result.error) {
        setFormError(result.error)
        return
      }

      setCurrentSession(result.user.id)
      navigate('/profile')
    }
  }

  return (
    <section className={`${shared.screen} ${styles.screen}`}>
      <form className={styles.content} onSubmit={handleSubmit} noValidate>
        <h1 className={shared.title}>
          Create your
          <br />
          PopX account
        </h1>

        <div className={styles.fields}>
          <TextField
            label="Full Name"
            name="fullName"
            placeholder="Enter your full name"
            autoComplete="name"
            required
            value={values.fullName}
            error={getError('fullName')}
            onBlur={markTouched}
            onChange={updateField}
          />
          <TextField
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            autoComplete="tel"
            required
            value={values.phone}
            error={getError('phone')}
            onBlur={markTouched}
            onChange={updateField}
          />
          <TextField
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email address"
            autoComplete="email"
            required
            value={values.email}
            error={getError('email') || formError}
            onBlur={markTouched}
            onChange={updateField}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="new-password"
            required
            value={values.password}
            error={getError('password')}
            onBlur={markTouched}
            onChange={updateField}
          />
          <TextField
            label="Company Name"
            name="company"
            placeholder="Enter your company name"
            autoComplete="organization"
            value={values.company}
            onChange={updateField}
          />
        </div>

        <fieldset className={styles.agency}>
          <legend>Are you an Agency?</legend>
          <div className={styles.radioGroup}>
            <RadioButton
              label="Yes"
              name="agency"
              value="yes"
              checked={values.agency === 'yes'}
              onChange={updateField}
            />
            <RadioButton
              label="No"
              name="agency"
              value="no"
              checked={values.agency === 'no'}
              onChange={updateField}
            />
          </div>
        </fieldset>

        <div className={styles.footer}>
          <Button type="submit">Create Account</Button>
        </div>
      </form>
    </section>
  )
}

export default memo(Signup)
