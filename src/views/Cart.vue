<template>
  <div class="cart container">
    <h1 class="section-title">Корзина</h1>
    
    <div v-if="items.length" class="cart-items">
      <div v-for="item in items" :key="item.id" class="cart-item">
        <div class="cart-item-image">
          <img v-if="item.image" :src="item.image" :alt="item.name" class="cart-thumb">
          <span v-else>{{ item.icon || '📦' }}</span>
        </div>
        <div class="cart-item-info">
          <h3>{{ item.name }}</h3>
          <p class="cart-item-price">{{ formatPrice(item.price) }} ₽</p>
        </div>
        <div class="cart-item-quantity">
          <button @click="updateQuantity(item.id, item.quantity - 1)" class="qty-btn">−</button>
          <span class="quantity">{{ item.quantity }}</span>
          <button @click="updateQuantity(item.id, item.quantity + 1)" class="qty-btn">+</button>
        </div>
        <div class="cart-item-total">
          {{ formatPrice(item.price * item.quantity) }} ₽
        </div>
        <button @click="removeFromCart(item.id)" class="remove-btn">✕</button>
      </div>
      
      <div class="cart-total">
        <strong>Итого: {{ formatPrice(totalPrice) }} ₽</strong>
      </div>
      <button class="btn btn-primary btn-large" @click="checkout">Оформить заказ</button>
    </div>
    
    <div v-else class="empty-cart">
      <p>🛒 Корзина пуста</p>
      <router-link :to="{ name: 'catalog' }" class="btn btn-primary">Перейти в каталог</router-link>
    </div>
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart'
import { useModal } from '../composables/useModal'

const { items, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart()
const { showNotification } = useModal()

const formatPrice = (price) => price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const checkout = () => {
  showNotification('✨ Заказ оформлен! (демо-режим)', 'success')
  clearCart()
}
</script>

<style scoped>
.cart {
  padding: var(--spacing-xl) 0;
  min-height: 60vh;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto auto;
  align-items: center;
  gap: var(--spacing-md);
  background: var(--bg-secondary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
}

.cart-item-image {
  width: 60px;
  height: 60px;
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  overflow: hidden;
}

.cart-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item-info h3 {
  font-size: 1rem;
  margin-bottom: 4px;
}

.cart-item-price {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.cart-item-quantity {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.qty-btn {
  width: 30px;
  height: 30px;
  background: var(--bg-accent);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-weight: bold;
  color: var(--warm-sand);
}

.qty-btn:hover {
  background: var(--warm-sand);
  color: var(--bg-primary);
}

.quantity {
  min-width: 30px;
  text-align: center;
  font-weight: 600;
}

.cart-item-total {
  font-weight: 600;
  color: var(--warm-sand);
}

.remove-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: var(--text-secondary);
  width: 30px;
  height: 30px;
  border-radius: 50%;
}

.remove-btn:hover {
  background: rgba(244, 67, 54, 0.2);
  color: #f44336;
}

.cart-total {
  text-align: right;
  font-size: 1.3rem;
  margin-top: var(--spacing-lg);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
}

.empty-cart {
  text-align: center;
  padding: var(--spacing-xl) 0;
}

@media (max-width: 768px) {
  .cart-item {
    grid-template-columns: 60px 1fr;
    grid-template-rows: auto auto auto;
  }
  .cart-item-quantity {
    grid-column: 2;
  }
  .cart-item-total {
    grid-column: 2;
  }
}
</style>