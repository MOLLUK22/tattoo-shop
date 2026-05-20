<template>
  <div class="admin-page">
    <div class="container">
      <h1 class="section-title">Панель <span class="accent">администратора</span></h1>
      <div v-if="!isAuth" class="auth-warning"><span class="warning-icon">🔒</span><h2>Необходима авторизация</h2><p>Для доступа к панели администратора войдите в систему</p><router-link :to="{ name: 'auth' }" class="btn btn-primary">Войти</router-link></div>
      <div v-else-if="!isAdmin" class="auth-warning"><span class="warning-icon">⛔</span><h2>Доступ запрещён</h2><p>У вас нет прав администратора</p><router-link :to="{ name: 'home' }" class="btn btn-primary">На главную</router-link></div>
      <div v-else class="admin-dashboard">
        <div class="admin-tabs">
          <router-link :to="{ name: 'admin-products' }" class="tab-btn" :class="{ active: $route.name === 'admin-products' }">📦 Товары</router-link>
          <router-link :to="{ name: 'admin-orders' }" class="tab-btn" :class="{ active: $route.name === 'admin-orders' }">🛒 Заказы</router-link>
          <router-link :to="{ name: 'admin-users' }" class="tab-btn" :class="{ active: $route.name === 'admin-users' }">👥 Пользователи</router-link>
        </div>
        <div class="admin-content"><router-view /></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuth } from '../composables/useAuth'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const { isAuth, isAdmin } = useAuth()
const router = useRouter()

onMounted(() => {
  if (isAuth && isAdmin && router.currentRoute.value.name === 'admin') {
    router.replace({ name: 'admin-products' })
  }
})
</script>

<style scoped>
.admin-page { 
  padding: var(--spacing-xl) 0; 
  min-height: 70vh; 
  margin-top: var(--spacing-lg);
}
.auth-warning { text-align: center; padding: var(--spacing-xl); background: var(--bg-secondary); border-radius: var(--radius-lg); max-width: 500px; margin: 0 auto; }
.warning-icon { font-size: 4rem; display: block; margin-bottom: var(--spacing-md); }
.admin-tabs { display: flex; gap: var(--spacing-xs); background: var(--bg-secondary); padding: var(--spacing-xs); border-radius: var(--radius-lg); margin-bottom: var(--spacing-lg); }
.tab-btn { padding: var(--spacing-sm) var(--spacing-lg); background: transparent; border: none; border-radius: var(--radius-md); color: var(--text-primary); cursor: pointer; font-size: 1rem; font-weight: 500; text-decoration: none; }
.tab-btn:hover { background: var(--bg-accent); }
.tab-btn.active { background: var(--bg-accent); color: var(--warm-sand); }
.admin-content { background: var(--bg-secondary); border-radius: var(--radius-lg); padding: var(--spacing-lg); min-height: 500px; }
</style>