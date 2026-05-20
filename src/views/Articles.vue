<template>
  <div class="articles-page container">
    <h1 class="section-title">Полезные <span class="accent">статьи</span></h1>
    <p class="section-subtitle">Советы, рекомендации и новости из мира тату</p>

    <div class="articles-list">
      <div v-for="article in articles" :key="article.id" class="article-full-card">
        <div class="article-full-image">
          <span>{{ article.icon }}</span>
        </div>
        <div class="article-full-content">
          <div class="article-meta">
            <span class="article-date">{{ article.date }}</span>
            <span class="article-category">{{ article.category }}</span>
            <span class="article-views">👁 {{ article.views }}</span>
          </div>
          <h2 class="article-full-title">{{ article.title }}</h2>
          <p class="article-full-excerpt">{{ article.excerpt }}</p>
          <div class="article-tags">
            <span v-for="tag in article.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
          <!-- Переход на детальную статью по имени маршрута с параметром id -->
          <router-link :to="{ name: 'article', params: { id: article.id } }" class="btn btn-primary">
            Читать статью
          </router-link>
        </div>
      </div>
    </div>

    <!-- Пагинация (опционально) -->
    <div class="pagination">
      <button class="btn btn-outline btn-small" :disabled="currentPage === 1">←</button>
      <span class="page-info">{{ currentPage }} из {{ totalPages }}</span>
      <button class="btn btn-outline btn-small" :disabled="currentPage === totalPages">→</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const currentPage = ref(1)
const totalPages = ref(1) // позже можно реализовать динамическую пагинацию

const articles = ref([
  { 
    id: 1, 
    title: 'Как выбрать первую тату-машинку',
    excerpt: 'Подробное руководство для начинающих мастеров. Рассказываем о типах машинок, их особенностях и на что обратить внимание при выборе.',
    date: '15.03.2026',
    category: 'Обучение',
    views: 1234,
    icon: '⚙️',
    tags: ['оборудование', 'новичкам', 'выбор']
  },
  { 
    id: 2, 
    title: 'Уход за свежей татуировкой',
    excerpt: 'Советы по заживлению и сохранению яркости. Правильный уход - залог красивой татуировки на долгие годы.',
    date: '10.03.2026',
    category: 'Уход',
    views: 2345,
    icon: '💊',
    tags: ['уход', 'заживление', 'советы']
  },
  { 
    id: 3, 
    title: 'Топ-5 брендов пигментов',
    excerpt: 'Обзор лучших производителей красок для тату. Сравнение характеристик, стойкости и цветовой палитры.',
    date: '05.03.2026',
    category: 'Обзоры',
    views: 3456,
    icon: '🎨',
    tags: ['пигменты', 'бренды', 'обзор']
  },
  { 
    id: 4, 
    title: 'Стерилизация оборудования',
    excerpt: 'Правила обработки инструментов и важность стерильности в работе тату-мастера.',
    date: '01.03.2026',
    category: 'Безопасность',
    views: 4567,
    icon: '🧼',
    tags: ['стерилизация', 'безопасность', 'оборудование']
  },
  { 
    id: 5, 
    title: 'Как выбрать эскиз',
    excerpt: 'Советы по выбору рисунка и размера татуировки. Что важно учесть перед походом к мастеру.',
    date: '25.02.2026',
    category: 'Советы',
    views: 5678,
    icon: '✏️',
    tags: ['эскиз', 'дизайн', 'советы']
  },
  { 
    id: 6, 
    title: 'История татуировки',
    excerpt: 'От древних ритуалов до современного искусства. Интересные факты из мира тату.',
    date: '20.02.2026',
    category: 'История',
    views: 6789,
    icon: '📜',
    tags: ['история', 'интересное']
  }
])
</script>

<style scoped>
.articles-page {
  padding: var(--spacing-xl) 0;
}
.articles-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  margin: var(--spacing-lg) 0;
}
.article-full-card {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: var(--spacing-lg);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-normal);
}
.article-full-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}
.article-full-image {
  height: 100%;
  min-height: 200px;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 1px solid var(--border-color);
}
.article-full-image span {
  font-size: 4rem;
  opacity: 0.7;
}
.article-full-content {
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.article-meta {
  display: flex;
  gap: var(--spacing-md);
  color: var(--text-secondary);
  font-size: 0.9rem;
  flex-wrap: wrap;
}
.article-full-title {
  font-size: 1.5rem;
  margin: 0;
  color: var(--warm-sand);
}
.article-full-excerpt {
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
  line-height: 1.6;
}
.article-tags {
  display: flex;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
  margin: var(--spacing-xs) 0;
}
.tag {
  background: var(--bg-primary);
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xl);
}
.page-info {
  color: var(--text-secondary);
}
@media (max-width: 768px) {
  .article-full-card {
    grid-template-columns: 1fr;
  }
  .article-full-image {
    min-height: 150px;
    border-right: none;
    border-bottom: 1px solid var(--border-color);
  }
}
</style>