<script setup>
import { computed } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useCart } from '../composables/useCart'

const { isAuth, userName } = useAuth()
const { cartCount } = useCart()
</script>

<template>
  <header class="header">
    <div class="container header-container">
      <div class="logo" @click="$router.push({ name: 'home' })">
        <span class="logo-text">INK</span>
        <span class="logo-text accent">TATTOO</span>
      </div>
      <nav class="nav">
        <router-link :to="{ name: 'home' }" class="nav-link"
          :class="{ active: $route.name === 'home' }">Главная</router-link>
        <router-link :to="{ name: 'catalog' }" class="nav-link"
          :class="{ active: $route.name === 'catalog' }">Каталог</router-link>
        <router-link :to="{ name: 'salon' }" class="nav-link"
          :class="{ active: $route.name?.includes('salon') }">Салон</router-link>
        <router-link :to="{ name: 'contacts' }" class="nav-link"
          :class="{ active: $route.name === 'contacts' }">Контакты</router-link>
        <router-link :to="{ name: 'delivery' }" class="nav-link"
          :class="{ active: $route.name === 'delivery' }">Доставка</router-link>
      </nav>
      <div class="user-actions">
        <router-link :to="{ name: 'cart' }" class="cart-link">
          <span class="cart-icon">🛒</span>
          <span v-if="cartCount" class="cart-count">{{ cartCount }}</span>
        </router-link>
        <router-link v-if="!isAuth" :to="{ name: 'auth' }" class="btn btn-primary btn-small">Войти</router-link>
        <span v-else class="user-name" @click="$router.push({ name: 'admin' })">{{ userName }}</span>
      </div>
    </div>
  </header>
</template>
