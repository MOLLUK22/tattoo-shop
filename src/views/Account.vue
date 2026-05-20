<template>
  <div class="account-page">
    <div class="container">
      <h1 class="section-title">
        <span v-if="isAdmin">Панель управления</span>
        <span v-else>Личный кабинет</span>
      </h1>

      <div v-if="!isAuth" class="not-auth">
        <p>Для доступа к личному кабинету необходимо войти</p>
        <router-link :to="{ name: 'auth' }" class="btn btn-primary">Войти</router-link>
        <router-link :to="{ name: 'auth' }" class="btn btn-outline">Зарегистрироваться</router-link>
      </div>

      <div v-else-if="isAdmin" class="admin-panel">
        <p>Добро пожаловать, администратор!</p>
        <div class="admin-links">
          <router-link :to="{ name: 'admin-products' }" class="btn btn-primary">Товары</router-link>
          <router-link :to="{ name: 'admin-users' }" class="btn btn-outline">Пользователи</router-link>
          <router-link :to="{ name: 'admin-orders' }" class="btn btn-outline">Заказы</router-link>
        </div>
        <button @click="handleLogout" class="btn btn-outline logout-btn">Выйти</button>
      </div>

      <div v-else class="user-profile">
        <div class="profile-card">
          <div class="profile-avatar">{{ userAvatar }}</div>
          <div class="profile-info">
            <p><strong>Имя:</strong> {{ userName }}</p>
            <p><strong>Email:</strong> {{ userEmail }}</p>
            <p><strong>Телефон:</strong> {{ userPhone || 'не указан' }}</p>
            <p><strong>Дата рождения:</strong> {{ userBirthday || 'не указана' }}</p>
          </div>
          <div class="profile-actions">
            <button @click="goToEditProfile" class="btn btn-primary">Редактировать профиль</button>
            <button @click="handleLogout" class="btn btn-outline">Выйти</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { isAuth, isAdmin, userName, userEmail, userAvatar, userPhone, userBirthday, logout } = useAuth()

const goToEditProfile = () => {
  router.push({ name: 'account-profile' })
}

const handleLogout = () => {
  logout()
  router.push('/')
}
</script>

<style scoped>
.account-page {
  padding: var(--spacing-xl) 0;
  min-height: 70vh;
}
.section-title {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}
.not-auth {
  text-align: center;
  max-width: 400px;
  margin: 0 auto;
}
.admin-panel {
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
}
.admin-links {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  margin: var(--spacing-lg) 0;
}
.profile-card {
  max-width: 500px;
  margin: 0 auto;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
}
.profile-avatar {
  width: 80px;
  height: 80px;
  background: var(--bg-accent);
  border: 2px solid var(--warm-sand);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  margin: 0 auto var(--spacing-md);
}
.profile-info p {
  margin-bottom: var(--spacing-sm);
}
.profile-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
  margin-top: var(--spacing-lg);
}
.logout-btn {
  margin-top: var(--spacing-md);
}
</style>