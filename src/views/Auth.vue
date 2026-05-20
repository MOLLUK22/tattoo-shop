<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>{{ isLoginMode ? 'Вход' : 'Регистрация' }}</h2>

      <form @submit.prevent="handleSubmit">
        <div v-if="!isLoginMode" class="form-group">
          <label>ФИО</label>
          <input type="text" v-model="form.fullName" required />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="form.email" required />
        </div>

        <div class="form-group">
          <label>Пароль</label>
          <input type="password" v-model="form.password" required />
        </div>

        <div v-if="!isLoginMode" class="form-group">
          <label>Подтверждение пароля</label>
          <input type="password" v-model="form.confirmPassword" required />
        </div>

        <button type="submit" class="btn btn-primary btn-large">
          {{ isLoginMode ? 'Войти' : 'Зарегистрироваться' }}
        </button>
      </form>

      <p class="toggle-mode">
        {{ isLoginMode ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}
        <button type="button" @click="toggleMode" class="link-btn">
          {{ isLoginMode ? 'Зарегистрируйтесь' : 'Войдите' }}
        </button>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useRouter } from 'vue-router'

const router = useRouter()
const { register, login } = useAuth()
const isLoginMode = ref(true)

const form = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const toggleMode = () => {
  isLoginMode.value = !isLoginMode.value
  form.fullName = ''
  form.email = ''
  form.password = ''
  form.confirmPassword = ''
}

const handleSubmit = () => {
  if (isLoginMode.value) {
    if (login(form.email, form.password)) {
      router.push({ name: 'home' })
    }
  } else {
    if (form.password !== form.confirmPassword) {
      alert('Пароли не совпадают')
      return
    }
    if (register(form.email, form.password, form.fullName)) {
      router.push({ name: 'home' })
    }
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
}
.auth-card {
  background: var(--bg-secondary);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 450px;
  border: 1px solid var(--border-color);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-group label {
  display: block;
  margin-bottom: var(--spacing-xs);
  font-weight: 500;
}
.form-group input {
  width: 100%;
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
}
.toggle-mode {
  margin-top: var(--spacing-lg);
  text-align: center;
}
.link-btn {
  background: none;
  border: none;
  color: var(--warm-sand);
  cursor: pointer;
  text-decoration: underline;
}
</style>