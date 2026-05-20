<script setup>
import { useCart } from '../composables/useCart'

const props = defineProps(['product'])
const { addToCart } = useCart()

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const handleImageError = (e) => {
  e.target.style.display = 'none'
  e.target.parentNode.innerHTML = '<div class="image-placeholder">🖤</div>'
}
</script>

<template>
  <div class="product-card">
    <div class="product-image">
      <img v-if="product.image" :src="product.image" :alt="product.name" @error="handleImageError">
      <div v-else class="image-placeholder">{{ product.icon || '🖤' }}</div>
    </div>
    <h3 class="product-name">{{ product.name }}</h3>
    <p class="product-description">{{ product.description }}</p>
    <div class="product-footer">
      <span class="product-price">{{ formatPrice(product.price) }} ₽</span>
      <button class="btn btn-primary btn-small" @click="addToCart">В корзину</button>
    </div>
  </div>
</template>
