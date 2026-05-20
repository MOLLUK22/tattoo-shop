<template>
  <div class="catalog container">
    <h1 class="section-title">Каталог <span class="accent">товаров</span></h1>
    
    <div class="catalog-filters">
      <input type="text" v-model="searchQuery" placeholder="🔍 Поиск по названию или описанию..." class="search-input">
      <select v-model="selectedCategory" class="category-filter">
        <option value="">Все категории</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
    </div>

    <div v-if="products.length" class="products-grid">
      <div v-for="product in products" :key="product.id" class="product-card">
        <router-link :to="{ name: 'product', params: { id: product.id } }" class="product-link">
          <div class="product-image-wrapper">
            <div class="product-image">
              <img v-if="product.image" :src="product.image" :alt="product.name">
              <span v-else>{{ product.icon || '📦' }}</span>
            </div>
            <div class="image-gradient"></div>
          </div>
          <h3 class="product-name">{{ product.name }}</h3>
          <p class="product-description">{{ product.description?.slice(0, 60) }}...</p>
          <div class="product-footer">
            <span class="product-price">{{ formatPrice(product.price) }} ₽</span>
          </div>
        </router-link>
        <div class="product-actions">
          <button class="btn btn-primary btn-small" @click="addToCart(product)">В корзину</button>
          <button class="icon-btn" @click="toggleFavorite(product)" :class="{ active: isFavorite(product.id) }">
            {{ isFavorite(product.id) ? '❤️' : '♡' }}
          </button>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>😕 Товары не найдены</p>
      <button @click="clearFilters" class="btn btn-outline">Сбросить фильтры</button>
    </div>
  </div>
</template>

<script setup>
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { useFavorites } from '../composables/useFavorites'

const { products, searchQuery, selectedCategory, categories } = useProducts()
const { addToCart } = useCart()
const { toggleFavorite, isFavorite } = useFavorites()

const formatPrice = (price) => price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
}
</script>

<style scoped>
.catalog {
  padding: var(--spacing-xl) 0;
  min-height: 70vh;
}

/* Заголовок "Каталог товаров" */
.section-title {
  margin-bottom: var(--spacing-lg);
}

/* Блок с поиском и фильтром — отступ снизу маленький */
.catalog-filters {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  flex-wrap: wrap;
  align-items: center;
}

.search-input {
  flex: 1;
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.9rem;
  transition: all 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: var(--warm-sand);
  box-shadow: 0 0 0 2px rgba(163, 153, 146, 0.2);
}

.category-filter {
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.9rem;
  min-width: 160px;
  cursor: pointer;
}

/* Сетка товаров — отступ сверху маленький */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}

.product-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all 0.3s;
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}

.product-link {
  text-decoration: none;
  display: block;
  padding: var(--spacing-sm);
}

.product-name {
  font-size: 1.1rem;
  margin: var(--spacing-sm) 0 var(--spacing-xs);
  color: var(--text-primary);
  text-align: left;
}

.product-description {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: var(--spacing-sm);
  line-height: 1.4;
  text-align: left;
}

.product-footer {
  margin-bottom: var(--spacing-sm);
  text-align: left;
}

.product-price {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--warm-sand);
}

.product-actions {
  display: flex;
  gap: var(--spacing-xs);
  padding: 0 var(--spacing-sm) var(--spacing-sm);
}

.product-actions .btn {
  flex: 1;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border: 1px solid var(--border-color);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-btn:hover,
.icon-btn.active {
  background: var(--bg-accent);
  border-color: var(--warm-sand);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl) 0;
}

@media (max-width: 768px) {
  .catalog-filters {
    flex-direction: column;
  }
  .category-filter {
    width: 100%;
  }
}
</style>

<!-- <style scoped>
.catalog {
  padding: var(--spacing-xl) 0;
  min-height: 70vh;
}

.catalog-filters {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 1rem;
  transition: all 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: var(--warm-sand);
  box-shadow: 0 0 0 2px rgba(163, 153, 146, 0.2);
}

.category-filter {
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 1rem;
  min-width: 180px;
  cursor: pointer;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.product-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all 0.3s;
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}

.product-link {
  text-decoration: none;
  display: block;
  padding: 0 var(--spacing-sm);
}

.product-name {
  font-size: 1.1rem;
  margin: var(--spacing-sm) 0 var(--spacing-xs);
  color: var(--text-primary);
  text-align: left;
}

.product-description {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: var(--spacing-sm);
  line-height: 1.4;
  text-align: left;
}

.product-footer {
  margin-bottom: var(--spacing-sm);
  text-align: left;
}

.product-price {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--warm-sand);
}

.product-actions {
  display: flex;
  gap: var(--spacing-xs);
  padding: 0 var(--spacing-sm) var(--spacing-sm);
}

.product-actions .btn {
  flex: 1;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border: 1px solid var(--border-color);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-btn:hover,
.icon-btn.active {
  background: var(--bg-accent);
  border-color: var(--warm-sand);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl) 0;
}
</style> -->