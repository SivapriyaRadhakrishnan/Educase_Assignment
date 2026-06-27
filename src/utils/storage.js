const USERS_KEY = 'popxUsers'
const CURRENT_USER_KEY = 'currentUser'
const LOGGED_IN_KEY = 'isLoggedIn'

const normalizeEmail = (email) => email.trim().toLowerCase()

export const getUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    return Array.isArray(users) ? users : []
  } catch {
    return []
  }
}

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export const findUserByEmail = (email) => {
  const normalizedEmail = normalizeEmail(email)
  return getUsers().find((user) => normalizeEmail(user.email) === normalizedEmail)
}

export const registerUser = (values) => {
  const users = getUsers()
  const email = normalizeEmail(values.email)

  if (users.some((user) => normalizeEmail(user.email) === email)) {
    return { error: 'An account with this email already exists.' }
  }

  const user = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    email,
    password: values.password,
    company: values.company.trim(),
    agency: values.agency,
    profileImage: '',
  }

  saveUsers([...users, user])
  return { user }
}

export const loginUser = (email, password) => {
  const normalizedEmail = normalizeEmail(email)
  const user = getUsers().find(
    (storedUser) =>
      normalizeEmail(storedUser.email) === normalizedEmail && storedUser.password === password,
  )

  if (!user) {
    return null
  }

  setCurrentSession(user.id)
  return user
}

export const setCurrentSession = (userId) => {
  localStorage.setItem(LOGGED_IN_KEY, 'true')
  localStorage.setItem(CURRENT_USER_KEY, userId)
}

export const logoutUser = () => {
  localStorage.removeItem(LOGGED_IN_KEY)
  localStorage.removeItem(CURRENT_USER_KEY)
}

export const isLoggedIn = () => localStorage.getItem(LOGGED_IN_KEY) === 'true'

export const getCurrentUser = () => {
  if (!isLoggedIn()) {
    return null
  }

  const currentUser = localStorage.getItem(CURRENT_USER_KEY)
  return getUsers().find((user) => user.id === currentUser || user.email === currentUser) || null
}

export const updateCurrentUser = (updates) => {
  const currentUser = getCurrentUser()

  if (!currentUser) {
    return null
  }

  const users = getUsers().map((user) =>
    user.id === currentUser.id ? { ...user, ...updates } : user,
  )
  saveUsers(users)
  return users.find((user) => user.id === currentUser.id)
}
