import { ref, watch } from 'vue'
import { useModal } from './useModal'

const STORAGE_KEY = 'auth-user'
const USERS_KEY = 'registered-users'
const ADMIN_EMAIL = 'admin@tattoo.ru'
const ADMIN_PASSWORD = 'admin123'
const ADMIN_NAME = 'Администратор'

const user = ref(null)
const isAuth = ref(false)
const isAdmin = ref(false)

const { showNotification } = useModal()

const loadFromStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      user.value = parsed
      isAuth.value = true
      isAdmin.value = parsed.email === ADMIN_EMAIL
    } catch (e) {
      console.error('Ошибка парсинга auth:', e)
      localStorage.removeItem(STORAGE_KEY)
    }
  }
}
loadFromStorage()

watch(user, (newVal) => {
  if (newVal) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
    isAuth.value = true
    isAdmin.value = newVal.email === ADMIN_EMAIL
  } else {
    localStorage.removeItem(STORAGE_KEY)
    isAuth.value = false
    isAdmin.value = false
  }
}, { deep: true })

export function useAuth() {
  const register = (email, password, fullName) => {
    if (email === ADMIN_EMAIL) {
      showNotification('Этот email занят', 'error')
      return false
    }
    let users = []
    const storedUsers = localStorage.getItem(USERS_KEY)
    if (storedUsers) {
      try {
        users = JSON.parse(storedUsers)
      } catch (e) { console.error(e) }
    }
    if (users.find(u => u.email === email)) {
      showNotification('Пользователь с таким email уже существует', 'error')
      return false
    }
    const newUser = {
      id: Date.now(),
      email,
      password,
      name: fullName,
      role: 'user',
      avatar: '👤',
      phone: '',
      birthday: '',
      createdAt: new Date().toISOString(),
      orders: []
    }
    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    user.value = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: 'user',
      avatar: '👤',
      phone: '',
      birthday: ''
    }
    showNotification('Регистрация успешна!', 'success')
    return true
  }

  const login = (email, password) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      user.value = {
        id: 0,
        email: ADMIN_EMAIL,
        name: ADMIN_NAME,
        role: 'admin',
        avatar: '👑',
        phone: '',
        birthday: ''
      }
      showNotification('Добро пожаловать, администратор!', 'success')
      return true
    }
    const storedUsers = localStorage.getItem(USERS_KEY)
    if (!storedUsers) {
      showNotification('Неверный email или пароль', 'error')
      return false
    }
    try {
      const users = JSON.parse(storedUsers)
      const found = users.find(u => u.email === email && u.password === password)
      if (found) {
        user.value = {
          id: found.id,
          email: found.email,
          name: found.name,
          role: found.role || 'user',
          avatar: '👤',
          phone: found.phone || '',
          birthday: found.birthday || ''
        }
        showNotification(`Добро пожаловать, ${found.name}!`, 'success')
        return true
      } else {
        showNotification('Неверный email или пароль', 'error')
        return false
      }
    } catch (e) {
      showNotification('Ошибка при входе', 'error')
      return false
    }
  }

  const logout = () => {
    user.value = null
    showNotification('Вы вышли из системы', 'info')
  }

  const getAllUsers = () => {
    const stored = localStorage.getItem(USERS_KEY)
    return stored ? JSON.parse(stored) : []
  }

  const deleteUser = (id) => {
    let users = getAllUsers()
    users = users.filter(u => u.id !== id)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    showNotification('Пользователь удалён', 'info')
    return true
  }

  return {
    user,
    isAuth,
    isAdmin,
    userName: user.value?.name || '',
    userEmail: user.value?.email || '',
    userRole: user.value?.role || '',
    userAvatar: user.value?.avatar || '👤',
    userPhone: user.value?.phone || '',
    userBirthday: user.value?.birthday || '',
    register,
    login,
    logout,
    getAllUsers,
    deleteUser
  }
}