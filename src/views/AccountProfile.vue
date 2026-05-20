<template>
  <div class="profile-edit">
    <div class="container">
      <h1 class="section-title">Редактирование профиля</h1>

      <form @submit.prevent="saveProfile" class="profile-form">
        <div class="form-group">
          <label>ФИО</label>
          <input type="text" v-model="form.fullName" required />
        </div>

        <div class="form-group">
          <label>Дата рождения</label>
          <input type="date" v-model="form.birthday" />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="form.email" disabled />
        </div>

        <div class="form-group">
          <label>Телефон</label>
          <input type="tel" v-model="form.phone" placeholder="+7 (999) 123-45-67" />
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Сохранить</button>
          <button type="button" class="btn btn-outline" @click="cancel">Отмена</button>
        </div>
      </form>

      <div v-if="showSuccess" class="success-message">✅ Профиль обновлён!</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { user } = useAuth()
const showSuccess = ref(false)

const form = reactive({
  fullName: '',
  birthday: '',
  email: '',
  phone: ''
})

onMounted(() => {
  if (user.value) {
    form.fullName = user.value.name || ''
    form.email = user.value.email || ''
    form.phone = user.value.phone || ''
    form.birthday = user.value.birthday || ''
  }
})

const saveProfile = () => {
  if (!form.fullName.trim()) {
    alert('Введите ФИО')
    return
  }

  if (user.value) {
    user.value.name = form.fullName
    user.value.birthday = form.birthday
    user.value.phone = form.phone
    localStorage.setItem('auth-user', JSON.stringify(user.value))

    const users = JSON.parse(localStorage.getItem('registered-users') || '[]')
    const userIndex = users.findIndex(u => u.id === user.value.id)
    if (userIndex !== -1) {
      users[userIndex].name = form.fullName
      users[userIndex].birthday = form.birthday
      users[userIndex].phone = form.phone
      localStorage.setItem('registered-users', JSON.stringify(users))
    }
  }

  showSuccess.value = true
  setTimeout(() => {
    showSuccess.value = false
    router.push({ name: 'account' })
  }, 1500)
}

const cancel = () => {
  router.push({ name: 'account' })
}
</script>

<style scoped>
.profile-edit {
  padding: var(--spacing-xl) 0;
  min-height: 70vh;
}
.section-title {
  text-align: center;
  font-size: 2rem;
  margin-bottom: var(--spacing-xl);
  color: var(--text-primary);
}
.profile-form {
  max-width: 500px;
  margin: 0 auto;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-group label {
  display: block;
  margin-bottom: var(--spacing-xs);
  font-weight: 500;
  color: var(--text-primary);
}
.form-group input {
  width: 100%;
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 1rem;
}
.form-group input:focus {
  outline: none;
  border-color: var(--warm-sand);
}
.form-actions {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
}
.form-actions .btn {
  flex: 1;
}
.success-message {
  max-width: 500px;
  margin: var(--spacing-md) auto 0;
  padding: var(--spacing-sm);
  background: rgba(76, 175, 80, 0.2);
  color: #4caf50;
  border: 1px solid #4caf50;
  border-radius: var(--radius-md);
  text-align: center;
}
</style>