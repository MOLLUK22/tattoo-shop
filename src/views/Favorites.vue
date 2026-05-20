<template>
  <div class="favorites-page container">
    <h1 class="section-title">Избранное</h1>
    <p class="section-subtitle">Товары, которые вам понравились</p>
    
    <div v-if="favorites.length" class="favorites-grid">
      <div v-for="product in favorites" :key="product.id" class="favorite-card">
        <div class="favorite-image">
          <span>{{ product.icon || '🖤' }}</span>
        </div>
        <div class="favorite-info">
          <h3 class="favorite-title">{{ product.name }}</h3>
          <p class="favorite-category">{{ product.category }}</p>
          <div class="favorite-price">{{ formatPrice(product.price) }} ₽</div>
        </div>
        <div class="favorite-actions">
          <button class="btn btn-primary btn-small" @click="addToCart(product)">В корзину</button>
          <button class="icon-btn" @click="removeFromFavorites(product.id)" title="Удалить">✕</button>
        </div>
      </div>
    </div>
    
    <div v-else class="favorites-empty">
      <span class="empty-icon">♡</span>
      <h3>В избранном пока пусто</h3>
      <p>Добавляйте товары, чтобы не потерять их</p>
      <router-link to="/catalog" class="btn btn-primary">Перейти в каталог</router-link>
    </div>
  </div>
</template>

<script setup>
import { useFavorites } from '../composables/useFavorites'
import { useCart } from '../composables/useCart'

const { favorites, removeFromFavorites } = useFavorites()
const { addToCart } = useCart()

const formatPrice = (price) => price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
</script>

<style scoped>
.favorites-page {
  padding: var(--spacing-xl) 0;
  min-height: 60vh;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-md);
  margin: var(--spacing-lg) 0;
}

.favorite-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.favorite-image {
  width: 60px;
  height: 60px;
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
}

.favorite-info {
  flex: 1;
}

.favorite-title {
  font-size: 1rem;
  margin-bottom: 4px;
}

.favorite-category {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.favorite-price {
  font-weight: 600;
  color: var(--warm-sand);
}

.favorite-actions {
  display: flex;
  gap: var(--spacing-xs);
}

.favorites-empty {
  text-align: center;
  padding: var(--spacing-xl) 0;
  max-width: 400px;
  margin: 0 auto;
}

.empty-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: var(--spacing-md);
  opacity: 0.6;
}

.favorites-empty h3 {
  margin-bottom: var(--spacing-sm);
}

.favorites-empty p {
  margin-bottom: var(--spacing-lg);
  color: var(--text-secondary);
}
</style>