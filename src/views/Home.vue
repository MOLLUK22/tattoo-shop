<template>
  <div class="home-page">
    <!-- HERO: полноэкранная картинка, текст и кнопки справа -->
    <section class="hero">
      <div class="hero-bg">
        <img src="/images/hero-bg.jpg" alt="Тату студия" class="hero-bg-image">
        <div class="hero-gradient-overlay"></div>
      </div>
      
      <div class="container hero-container">
        <div class="hero-text-block">
          <h1 class="hero-slogan">
            Качество,<br>которому доверяют<br>мастера
          </h1>
          <div class="hero-buttons">
            <router-link :to="{ name: 'catalog' }" class="btn btn-primary">🛒 Каталог</router-link>
            <router-link :to="{ name: 'favorites' }" class="btn btn-outline">♡ Избранное</router-link>
          </div>
        </div>
      </div>
      
      <div class="hero-blob-1"></div>
      <div class="hero-blob-2"></div>
    </section>

    <!-- Акции -->
    <section class="promo-section">
      <div class="container">
        <h2 class="section-title">🔥 Акции и <span class="accent">скидки</span></h2>
        <div class="promo-grid">
          <div class="promo-card" v-for="promo in promos" :key="promo.id">
            <div class="promo-icon">{{ promo.icon }}</div>
            <h3>{{ promo.title }}</h3>
            <p>{{ promo.description }}</p>
            <div class="promo-badge">{{ promo.badge }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Хиты продаж -->
    <section class="popular">
      <div class="container">
        <h2 class="section-title">Хиты <span class="accent">продаж</span></h2>
        <div v-if="popularProducts.length" class="products-grid">
          <div v-for="product in popularProducts" :key="product.id" class="product-card">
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
        <div v-else class="empty-state"><p>Популярные товары скоро появятся</p></div>
        <div class="text-center"><router-link :to="{ name: 'catalog' }" class="btn btn-outline">Смотреть весь каталог</router-link></div>
      </div>
    </section>

    <!-- Бренды -->
    <section class="brands-section">
      <div class="container">
        <h2 class="section-title">Наши <span class="accent">бренды</span></h2>
        <div class="brands-grid">
          <div class="brand-item" v-for="brand in brands" :key="brand.name"><span>{{ brand.name }}</span></div>
        </div>
      </div>
    </section>

    <!-- Статьи -->
    <section class="articles">
      <div class="container">
        <h2 class="section-title">Полезные <span class="accent">статьи</span></h2>
        <div class="articles-grid">
          <div v-for="article in articles" :key="article.id" class="article-card">
            <div class="article-image"><span>{{ article.icon }}</span></div>
            <div class="article-content">
              <div class="article-date">{{ article.date }}</div>
              <h3 class="article-title">{{ article.title }}</h3>
              <p class="article-excerpt">{{ article.excerpt }}</p>
              <router-link :to="{ name: 'article', params: { id: article.id } }" class="read-more">Читать далее →</router-link>
            </div>
          </div>
        </div>
        <div class="articles-btn-wrapper"><router-link :to="{ name: 'articles' }" class="btn btn-outline">Все статьи</router-link></div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { useFavorites } from '../composables/useFavorites'

const { popularProducts } = useProducts()
const { addToCart } = useCart()
const { toggleFavorite, isFavorite } = useFavorites()

const formatPrice = (price) => price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') || '0'

const promos = [
  { id: 1, icon: '🎁', title: 'Новичкам', description: 'Скидка 15% на первый заказ', badge: '-15%' },
  { id: 2, icon: '🤝', title: 'Друг за друга', description: 'Приведи друга – получи скидку 10%', badge: '-10%' },
  { id: 3, icon: '⚡', title: 'Комплектом', description: 'Машинка + иглы = скидка 20%', badge: '-20%' }
]

const brands = [
  { name: 'Eternal' }, { name: 'Intenze' }, { name: 'Kuro Sumi' },
  { name: 'Dynamic' }, { name: 'Starbrite' }, { name: 'World Famous' }
]

const articles = [
  { id: 1, title: 'Как выбрать первую тату-машинку', excerpt: 'Подробное руководство для начинающих мастеров...', date: '15.03.2026', icon: '📖' },
  { id: 2, title: 'Уход за свежей татуировкой', excerpt: 'Советы по заживлению и сохранению яркости...', date: '10.03.2026', icon: '💊' },
  { id: 3, title: 'Топ-5 брендов пигментов', excerpt: 'Обзор лучших производителей красок...', date: '05.03.2026', icon: '🎨' }
]
</script>

<style scoped>
/* HERO */
.hero {
  position: relative;
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-gradient-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: linear-gradient(to bottom, rgba(19, 20, 15, 0) 0%, rgba(19, 20, 15, 0.5) 50%, var(--bg-primary) 100%);
  pointer-events: none;
}

.hero-container {
  position: relative;
  z-index: 2;
  width: 100%;
  display: flex;
  justify-content: flex-end;
}

.hero-text-block {
  max-width: 500px;
  text-align: right;
  padding-right: var(--spacing-lg);
}

.hero-slogan {
  font-family: 'Montserrat', sans-serif;
  font-size: 2.8rem;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: var(--spacing-lg);
  color: var(--warm-sand);
  text-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
  text-align: right;
}

.hero-buttons {
  display: flex;
  gap: var(--spacing-md);
  justify-content: flex-end;
  flex-wrap: wrap;
}

.hero-blob-1,
.hero-blob-2 {
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  filter: blur(60px);
  z-index: 1;
  pointer-events: none;
}

.hero-blob-1 {
  bottom: -100px;
  left: -100px;
  background: radial-gradient(circle, rgba(163, 153, 146, 0.15), transparent);
}

.hero-blob-2 {
  top: -100px;
  right: -100px;
  background: radial-gradient(circle, rgba(163, 153, 146, 0.1), transparent);
}

/* Акции */
.promo-section {
  padding: var(--spacing-xl) 0;
  background: var(--bg-primary);
}

.promo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.promo-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
  transition: all 0.3s ease;
}

.promo-card:hover {
  transform: translateY(-5px);
  border-color: var(--warm-sand);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.promo-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-sm);
}

.promo-card h3 {
  font-size: 1.3rem;
  margin-bottom: var(--spacing-xs);
  color: var(--warm-sand);
}

.promo-card p {
  color: var(--text-secondary);
  margin-bottom: var(--spacing-md);
}

.promo-badge {
  display: inline-block;
  padding: 6px 16px;
  background: linear-gradient(135deg, #ffc107, #ff9800);
  color: #1a1a1a;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 1.2rem;
}

/* Хиты продаж */
.popular {
  padding: var(--spacing-xl) 0;
  background: var(--bg-primary);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-md);
  margin: var(--spacing-lg) 0;
}

.product-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all 0.3s ease;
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

.brands-section {
  padding: var(--spacing-lg) 0;
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  margin: var(--spacing-lg) 0;
}

.brands-grid {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.brand-item {
  flex: 1;
  min-width: 100px;
  text-align: center;
  padding: var(--spacing-sm);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  transition: all 0.2s;
}

.brand-item:hover {
  border-color: var(--warm-sand);
  transform: translateY(-2px);
}

.brand-item span {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
}

.articles {
  padding: var(--spacing-xl) 0;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-md);
  margin: var(--spacing-lg) 0;
}

.article-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all 0.3s;
}

.article-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}

.article-image {
  height: 160px;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--border-color);
}

.article-image span {
  font-size: 3rem;
  opacity: 0.6;
}

.article-content {
  padding: var(--spacing-md);
}

.article-date {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: var(--spacing-xs);
}

.article-title {
  font-size: 1.1rem;
  margin-bottom: var(--spacing-xs);
  color: var(--text-primary);
}

.article-excerpt {
  color: var(--text-secondary);
  margin-bottom: var(--spacing-sm);
  font-size: 0.95rem;
  line-height: 1.4;
}

.read-more {
  color: var(--warm-sand);
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.read-more:hover {
  gap: 8px;
}

.articles-btn-wrapper {
  text-align: center;
  margin-top: var(--spacing-lg);
}

.section-title {
  text-align: center;
  margin-bottom: var(--spacing-lg);
  font-size: clamp(1.8rem, 4vw, 2.5rem);
}

.section-title .accent {
  color: var(--warm-sand);
}

.text-center {
  text-align: center;
  margin-top: var(--spacing-lg);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl) 0;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .hero-slogan {
    font-size: 2rem;
  }
  .hero-buttons {
    flex-direction: column;
    align-items: flex-end;
  }
  .hero-text-block {
    padding-right: var(--spacing-md);
  }
  .promo-grid {
    grid-template-columns: 1fr;
  }
  .products-grid {
    grid-template-columns: 1fr;
  }
  .brands-grid {
    justify-content: center;
  }
  .articles-grid {
    grid-template-columns: 1fr;
  }
}
</style>