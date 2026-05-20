<template>
  <div class="brands-page container">
    <h1 class="section-title">Наши <span class="accent">бренды</span></h1>
    <p class="section-subtitle">Только оригинальная продукция от ведущих мировых производителей</p>

    <div class="brands-catalog">
      <div v-for="brand in brands" :key="brand.id" class="brand-card">
        <div class="brand-header">
          <span class="brand-icon">{{ brand.icon }}</span>
          <h2 class="brand-name">{{ brand.name }}</h2>
        </div>
        <p class="brand-description">{{ brand.description }}</p>
        <div class="brand-country">{{ brand.country }}</div>
        <!-- Переход в каталог с фильтром по бренду (по имени маршрута + query) -->
        <router-link 
          :to="{ name: 'catalog', query: { brand: brand.name } }" 
          class="btn btn-outline btn-small"
        >
          Смотреть товары бренда
        </router-link>
      </div>
    </div>

    <div class="info-block">
      <h2 class="text-center">Продукция именитых брендов по доступным ценам</h2>
      <p class="text-center">
        В нашем магазине представлены только оригинальные товары от ведущих мировых производителей.
        Мы гарантируем качество и подлинность всей продукции.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const brands = ref([
  { 
    id: 1, 
    name: 'Eternal', 
    icon: '⚡',
    country: 'США',
    description: 'Один из старейших производителей тату-красок, известный своими насыщенными пигментами.'
  },
  { 
    id: 2, 
    name: 'Intenze', 
    icon: '🎨',
    country: 'США',
    description: 'Пигменты премиум-класса, разработанные легендарным тату-мастером Марио Бартом.'
  },
  { 
    id: 3, 
    name: 'Kuro Sumi', 
    icon: '🗾',
    country: 'Япония',
    description: 'Традиционные японские пигменты на растительной основе.'
  },
  { 
    id: 4, 
    name: 'Dynamic', 
    icon: '💪',
    country: 'США',
    description: 'Известен своими яркими цветами и отличной укрывистостью.'
  },
  { 
    id: 5, 
    name: 'Starbrite', 
    icon: '⭐',
    country: 'США',
    description: 'Популярные пигменты для ярких и насыщенных работ.'
  },
  { 
    id: 6, 
    name: 'World Famous', 
    icon: '🌎',
    country: 'США',
    description: 'Современные пигменты с неоновыми и флюоресцентными цветами.'
  }
])
</script>

<style scoped>
.brands-page {
  padding: var(--spacing-xl) 0;
}
.brands-catalog {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-md);
  margin: var(--spacing-lg) 0;
}
.brand-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  transition: all var(--transition-normal);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.brand-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}
.brand-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}
.brand-icon {
  font-size: 2rem;
  background: var(--bg-primary);
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid var(--border-color);
}
.brand-name {
  font-size: 1.3rem;
  margin: 0;
  color: var(--warm-sand);
}
.brand-country {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: var(--spacing-xs);
}
.brand-description {
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
  flex: 1;
}
.info-block {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  margin-top: var(--spacing-xl);
}
.text-center {
  text-align: center;
}
</style>