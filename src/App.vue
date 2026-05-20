<template>
  <div class="site-wrapper">
    <header class="header">
      <div class="container header-container">
        <router-link :to="{ name: 'home' }" class="logo">
          INK<span>TATTOO</span>
        </router-link>
        <nav class="nav">
          <router-link :to="{ name: 'home' }" class="nav-link">Главная</router-link>
          <router-link :to="{ name: 'catalog' }" class="nav-link">Каталог</router-link>
          <router-link :to="{ name: 'contacts' }" class="nav-link">Контакты</router-link>
          <router-link :to="{ name: 'delivery' }" class="nav-link">Доставка</router-link>
          <router-link :to="{ name: 'about' }" class="nav-link">О нас</router-link>
        </nav>
        <div class="user-actions">
          <router-link :to="{ name: 'favorites' }" class="icon-link">❤️</router-link>
          <router-link :to="{ name: 'cart' }" class="icon-link">🛒</router-link>
          <router-link v-if="!isAuth" :to="{ name: 'auth' }" class="btn btn-small">Войти</router-link>
          <template v-else>
            <router-link :to="{ name: 'account' }" class="btn btn-small">Кабинет</router-link>
            <router-link v-if="isAdmin" :to="{ name: 'admin' }" class="btn btn-small">Админка</router-link>
          </template>
        </div>
      </div>
    </header>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="footer">
      <div class="container footer-container">
        <p>© 2026 INK TATTOO. Все права защищены.</p>
        <div class="socials">
          <a href="#">VK</a>
          <a href="#">TG</a>
          <a href="#">IG</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useAuth } from './composables/useAuth'

const { isAuth, isAdmin } = useAuth()
</script>

<style scoped>
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--warm-sand);
  text-decoration: none;
}
.nav {
  display: flex;
  gap: 1rem;
}
.nav-link {
  color: var(--text-primary);
  text-decoration: none;
}
.user-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.icon-link {
  font-size: 1.2rem;
  text-decoration: none;
  color: var(--text-primary);
}
.footer {
  margin-top: 2rem;
  padding: 1rem 0;
  text-align: center;
  border-top: 1px solid var(--border-color);
}
</style>