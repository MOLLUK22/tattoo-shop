<template>
  <div class="product-detail-page">
    <div class="container">
      <div v-if="product" class="product-detail">
        <div class="breadcrumbs"><router-link to="/">Главная</router-link> / <router-link to="/catalog">Каталог</router-link> / <span class="current">{{ product.name }}</span></div>

        <div class="product-layout">
          <div class="product-gallery">
  <div class="main-image">
    <img v-if="product.image" :src="product.image" :alt="product.name" class="product-detail-img">
    <span v-else class="product-icon-large">{{ product.icon || '📦' }}</span>
  </div>
  <div class="badge" v-if="product.popular">⭐ Хит продаж</div>
  <div class="badge out" v-if="!product.inStock">🚫 Нет в наличии</div>
</div>
          <!-- <div class="product-gallery">
            <div class="main-image"><span class="product-icon-large">{{ product.icon || '📦' }}</span></div>
            <img v-if="product.image" :src="product.image" :alt="product.name" class="product-detail-img">
<span v-else class="product-icon-large">{{ product.icon || '📦' }}</span>
            <div class="badge" v-if="product.popular">⭐ Хит продаж</div>
            <div class="badge out" v-if="!product.inStock">🚫 Нет в наличии</div>
          </div> -->

          <div class="product-info">
            <h1 class="product-title">{{ product.name }}</h1>
            <div class="product-meta"><span class="brand">🏷️ {{ product.brand || 'Без бренда' }}</span><span class="article">Артикул: #{{ product.id }}</span></div>
            <div class="product-price-block"><div class="price">{{ formatPrice(product.price) }} ₽</div></div>
            <div class="stock-status" :class="{ inStock: product.inStock, outStock: !product.inStock }">{{ product.inStock ? '✓ В наличии' : '✗ Нет в наличии' }}</div>
            <div class="product-actions">
              <div class="quantity-selector"><button @click="decrementQuantity" :disabled="quantity <= 1">−</button><span>{{ quantity }}</span><button @click="incrementQuantity" :disabled="!product.inStock">+</button></div>
              <button class="btn btn-primary btn-large" @click="addToCartHandler" :disabled="!product.inStock">🛒 Добавить в корзину</button>
              <button class="btn-favorite" @click="toggleFavoriteHandler" :class="{ active: isFav }">{{ isFav ? '❤️' : '♡' }}</button>
            </div>
          </div>
        </div>

        <!-- Характеристики -->
        <div class="specs-section">
          <h3>📋 Характеристики</h3>
          <div class="specs-grid">
            <div class="spec-item"><span class="spec-name">Бренд</span><span class="spec-value">{{ product.brand || '—' }}</span></div>
            <div class="spec-item"><span class="spec-name">Страна</span><span class="spec-value">{{ product.country || '—' }}</span></div>
            <div class="spec-item"><span class="spec-name">Гарантия</span><span class="spec-value">{{ product.warranty || '—' }}</span></div>
            <div class="spec-item"><span class="spec-name">Вес</span><span class="spec-value">{{ product.weight || '—' }}</span></div>
            <div class="spec-item"><span class="spec-name">Категория</span><span class="spec-value">{{ product.category }}</span></div>
            <div class="spec-item"><span class="spec-name">В наличии</span><span class="spec-value">{{ product.inStock ? 'Да' : 'Нет' }}</span></div>
          </div>
        </div>

        <!-- Описание -->
        <div class="description-section">
          <h3>📖 Описание</h3>
          <p>{{ product.description || 'Описание отсутствует' }}</p>
        </div>

        <!-- Отзывы (только для авторизованных) -->
        <div class="reviews-section">
          <h3>💬 Отзывы <span v-if="product.reviews?.length">({{ product.reviews.length }})</span></h3>
          
          <div v-if="product.reviews && product.reviews.length" class="reviews-list">
            <div v-for="review in product.reviews" :key="review.id" class="review-item">
              <div class="review-header"><strong>{{ review.author }}</strong><span class="review-rating">⭐ {{ review.rating }}</span><span class="review-date">{{ review.date }}</span></div>
              <p class="review-text">{{ review.text }}</p>
            </div>
          </div>
          <div v-else class="no-reviews"><p>Пока нет отзывов. Будьте первым!</p></div>

          <div v-if="isAuth" class="add-review">
            <h4>Оставить отзыв</h4>
            <form @submit.prevent="submitReview">
              <div class="form-group"><label>Оценка</label><select v-model="newReview.rating"><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option><option value="2">2 ★</option><option value="1">1 ★</option></select></div>
              <div class="form-group"><label>Текст отзыва</label><textarea v-model="newReview.text" rows="3" required placeholder="Поделитесь впечатлениями о товаре..."></textarea></div>
              <button type="submit" class="btn btn-primary">Отправить отзыв</button>
            </form>
          </div>
          <div v-else class="login-prompt"><router-link :to="{ name: 'auth' }">Войдите</router-link>, чтобы оставить отзыв.</div>
        </div>
      </div>

      <div v-else class="not-found"><h2>Товар не найден</h2><router-link to="/catalog" class="btn btn-primary">В каталог</router-link></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { useFavorites } from '../composables/useFavorites'
import { useAuth } from '../composables/useAuth'
import { useModal } from '../composables/useModal'

const route = useRoute()
const { getProductById, addReview } = useProducts()
const { addToCart } = useCart()
const { toggleFavorite, isFavorite } = useFavorites()
const { isAuth } = useAuth()
const { showNotification } = useModal()

const productId = computed(() => parseInt(route.params.id))
const product = computed(() => getProductById(productId.value))
const quantity = ref(1)
const isFav = computed(() => isFavorite(productId.value))

const newReview = ref({ rating: 5, text: '' })

const formatPrice = (price) => price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') || '0'

const incrementQuantity = () => { if (product.value?.inStock) quantity.value++ }
const decrementQuantity = () => { if (quantity.value > 1) quantity.value-- }

const addToCartHandler = () => {
  if (product.value) {
    addToCart({ ...product.value, quantity: quantity.value })
    showNotification(`✅ Товар "${product.value.name}" добавлен в корзину!`, 'success')
  }
}

const toggleFavoriteHandler = () => toggleFavorite(product.value)

const submitReview = () => {
  if (!newReview.value.text.trim()) {
    showNotification('Введите текст отзыва', 'error')
    return
  }
  addReview(product.value.id, {
    author: isAuth.value ? 'Пользователь' : 'Гость',
    rating: newReview.value.rating,
    text: newReview.value.text
  })
  newReview.value.text = ''
  showNotification('Спасибо за отзыв!', 'success')
}
</script>

<style scoped>
.product-detail-page { padding: var(--spacing-lg) 0; min-height: 70vh; }
.breadcrumbs { margin-bottom: var(--spacing-lg); color: var(--text-secondary); font-size: 0.9rem; }
.breadcrumbs a { color: var(--text-secondary); transition: color 0.2s; }
.breadcrumbs a:hover { color: var(--warm-sand); }
.breadcrumbs .current { color: var(--warm-sand); }
.product-layout { display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-xl); margin-bottom: var(--spacing-xl); }
.product-gallery { position: relative; }
.main-image { background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: var(--spacing-lg); text-align: center; min-height: 400px; display: flex; align-items: center; justify-content: center; }
.product-icon-large { font-size: 8rem; opacity: 0.7; }
.badge { position: absolute; top: var(--spacing-md); left: var(--spacing-md); background: linear-gradient(135deg, #ffc107, #ff9800); color: #1a1a1a; padding: 6px 14px; border-radius: var(--radius-full); font-weight: 600; font-size: 0.85rem; }
.badge.out { background: linear-gradient(135deg, #f44336, #d32f2f); color: white; }
.product-info { display: flex; flex-direction: column; }
.product-title { font-size: 2rem; margin-bottom: var(--spacing-sm); color: var(--warm-sand); }
.product-meta { display: flex; gap: var(--spacing-md); margin-bottom: var(--spacing-md); color: var(--text-secondary); font-size: 0.9rem; }
.product-price-block { margin-bottom: var(--spacing-md); }
.price { font-size: 2rem; font-weight: 700; color: var(--warm-sand); }
.stock-status { display: inline-block; padding: 6px 14px; border-radius: var(--radius-full); font-size: 0.9rem; font-weight: 500; margin-bottom: var(--spacing-lg); width: fit-content; }
.stock-status.inStock { background: rgba(76, 175, 80, 0.2); color: #4caf50; border: 1px solid #4caf50; }
.stock-status.outStock { background: rgba(244, 67, 54, 0.2); color: #f44336; border: 1px solid #f44336; }
.product-actions { display: flex; align-items: center; gap: var(--spacing-md); flex-wrap: wrap; }
.quantity-selector { display: flex; align-items: center; border: 1px solid var(--border-color); border-radius: var(--radius-md); overflow: hidden; }
.quantity-selector button { width: 40px; height: 40px; background: var(--bg-primary); border: none; color: var(--text-primary); font-size: 1.2rem; cursor: pointer; }
.quantity-selector button:hover:not(:disabled) { background: var(--bg-accent); color: var(--warm-sand); }
.quantity-selector button:disabled { opacity: 0.5; cursor: not-allowed; }
.quantity-selector span { width: 50px; text-align: center; font-weight: 600; }
.btn-favorite { width: 50px; height: 50px; border: 1px solid var(--border-color); background: var(--bg-primary); border-radius: var(--radius-md); font-size: 1.5rem; cursor: pointer; transition: all 0.2s; }
.btn-favorite:hover, .btn-favorite.active { background: var(--bg-accent); border-color: var(--warm-sand); }
.specs-section, .description-section, .reviews-section { background: var(--bg-secondary); border-radius: var(--radius-lg); padding: var(--spacing-lg); margin-top: var(--spacing-lg); }
.specs-section h3, .description-section h3, .reviews-section h3 { margin-bottom: var(--spacing-md); color: var(--warm-sand); }
.specs-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--spacing-sm); }
.spec-item { display: flex; justify-content: space-between; padding: var(--spacing-xs) 0; border-bottom: 1px solid var(--border-color); }
.spec-name { font-weight: 600; color: var(--text-secondary); }
.spec-value { color: var(--text-primary); }
.reviews-list { margin-bottom: var(--spacing-lg); }
.review-item { border-bottom: 1px solid var(--border-color); padding: var(--spacing-sm) 0; }
.review-header { display: flex; gap: var(--spacing-md); align-items: center; margin-bottom: var(--spacing-xs); flex-wrap: wrap; }
.review-rating { color: #ffc107; }
.review-date { color: var(--text-secondary); font-size: 0.85rem; }
.review-text { margin: 0; line-height: 1.5; }
.add-review, .login-prompt { margin-top: var(--spacing-lg); padding-top: var(--spacing-md); border-top: 1px solid var(--border-color); }
@media (max-width: 768px) { .product-layout { grid-template-columns: 1fr; } .specs-grid { grid-template-columns: 1fr; } }
</style>


<!-- <template>
  <div class="product-detail-page">
    <div class="container">
      <div v-if="product" class="product-detail">
        <div class="breadcrumbs">
          <router-link to="/">Главная</router-link> /
          <router-link to="/catalog">Каталог</router-link> /
          <span class="current">{{ product.name }}</span>
        </div>

        <div class="product-layout">
          <div class="product-gallery">
            <div class="main-image">
              <span class="product-icon-large">{{ product.icon || '📦' }}</span>
            </div>
            <div class="badge" v-if="product.popular">⭐ Хит продаж</div>
            <div class="badge out" v-if="!product.inStock">🚫 Нет в наличии</div>
          </div>

          <div class="product-info">
            <h1 class="product-title">{{ product.name }}</h1>
            <div class="product-meta">
              <span class="category">📁 {{ product.category }}</span>
              <span class="article">Артикул: #{{ product.id }}</span>
            </div>
            <div class="product-price-block">
              <div class="price">{{ formatPrice(product.price) }} ₽</div>
            </div>
            <div class="stock-status" :class="{ inStock: product.inStock, outStock: !product.inStock }">
              {{ product.inStock ? '✓ В наличии' : '✗ Нет в наличии' }}
            </div>
            <div class="product-actions">
              <div class="quantity-selector">
                <button @click="decrementQuantity" :disabled="quantity <= 1">−</button>
                <span>{{ quantity }}</span>
                <button @click="incrementQuantity" :disabled="!product.inStock">+</button>
              </div>
              <button class="btn btn-primary btn-large" @click="addToCartHandler" :disabled="!product.inStock">
                🛒 Добавить в корзину
              </button>
              <button class="btn-favorite" @click="toggleFavoriteHandler" :class="{ active: isFav }">
                {{ isFav ? '❤️' : '♡' }}
              </button>
            </div>
          </div>
        </div>

        <div class="product-tabs">
          <router-link :to="{ name: 'product-description', params: { id: product.id } }" class="tab-link">Описание</router-link>
          <router-link :to="{ name: 'product-specs', params: { id: product.id } }" class="tab-link">Характеристики</router-link>
          <router-link :to="{ name: 'product-reviews', params: { id: product.id } }" class="tab-link">Отзывы</router-link>
        </div>

        <router-view />
      </div>

      <div v-else class="not-found">
        <h2>Товар не найден</h2>
        <router-link to="/catalog" class="btn btn-primary">В каталог</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { useFavorites } from '../composables/useFavorites'
import { useModal } from '../composables/useModal'

const route = useRoute()
const { getProductById } = useProducts()
const { addToCart } = useCart()
const { toggleFavorite, isFavorite } = useFavorites()
const { showNotification } = useModal()

const productId = computed(() => parseInt(route.params.id))
const product = computed(() => getProductById(productId.value))
const quantity = ref(1)
const isFav = computed(() => isFavorite(productId.value))

const formatPrice = (price) => {
  return price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') || '0'
}

const incrementQuantity = () => {
  if (product.value?.inStock) quantity.value++
}

const decrementQuantity = () => {
  if (quantity.value > 1) quantity.value--
}

const addToCartHandler = () => {
  if (product.value) {
    addToCart({ ...product.value, quantity: quantity.value })
    showNotification(`✅ Товар "${product.value.name}" добавлен в корзину!`, 'success')
  }
}

const toggleFavoriteHandler = () => {
  toggleFavorite(product.value)
}
</script>

<style scoped>
.product-detail-page {
  padding: var(--spacing-lg) 0;
  min-height: 70vh;
}
.breadcrumbs {
  margin-bottom: var(--spacing-lg);
  color: var(--text-secondary);
  font-size: 0.9rem;
}
.breadcrumbs a {
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}
.breadcrumbs a:hover {
  color: var(--warm-sand);
}
.breadcrumbs .current {
  color: var(--warm-sand);
}
.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
}
.product-gallery {
  position: relative;
}
.main-image {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-icon-large {
  font-size: 8rem;
  opacity: 0.7;
}
.badge {
  position: absolute;
  top: var(--spacing-md);
  left: var(--spacing-md);
  background: linear-gradient(135deg, #ffc107, #ff9800);
  color: #1a1a1a;
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.85rem;
}
.badge.out {
  background: linear-gradient(135deg, #f44336, #d32f2f);
  color: white;
}
.product-info {
  display: flex;
  flex-direction: column;
}
.product-title {
  font-size: 2rem;
  margin-bottom: var(--spacing-sm);
  color: var(--warm-sand);
}
.product-meta {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  color: var(--text-secondary);
  font-size: 0.9rem;
}
.product-price-block {
  margin-bottom: var(--spacing-md);
}
.price {
  font-size: 2rem;
  font-weight: 700;
  color: var(--warm-sand);
}
.stock-status {
  display: inline-block;
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: var(--spacing-lg);
  width: fit-content;
}
.stock-status.inStock {
  background: rgba(76, 175, 80, 0.2);
  color: #4caf50;
  border: 1px solid #4caf50;
}
.stock-status.outStock {
  background: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
}
.product-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}
.quantity-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}
.quantity-selector button {
  width: 40px;
  height: 40px;
  background: var(--bg-primary);
  border: none;
  color: var(--text-primary);
  font-size: 1.2rem;
  cursor: pointer;
}
.quantity-selector button:hover:not(:disabled) {
  background: var(--bg-accent);
  color: var(--warm-sand);
}
.quantity-selector button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.quantity-selector span {
  width: 50px;
  text-align: center;
  font-weight: 600;
}
.btn-favorite {
  width: 50px;
  height: 50px;
  border: 1px solid var(--border-color);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  font-size: 1.5rem;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.btn-favorite:hover,
.btn-favorite.active {
  background: var(--bg-accent);
  border-color: var(--warm-sand);
}
.product-tabs {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xl);
  border-bottom: 2px solid var(--border-color);
  padding-bottom: var(--spacing-xs);
}
.tab-link {
  padding: var(--spacing-sm) var(--spacing-lg);
  color: var(--text-secondary);
  font-weight: 600;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}
.tab-link:hover,
.tab-link.router-link-active {
  color: var(--warm-sand);
  border-bottom-color: var(--warm-sand);
}
.not-found {
  text-align: center;
  padding: var(--spacing-xl) 0;
}
@media (max-width: 768px) {
  .product-layout {
    grid-template-columns: 1fr;
  }
}
</style> -->