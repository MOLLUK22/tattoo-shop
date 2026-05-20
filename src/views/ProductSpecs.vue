<template>
  <div class="product-specs">
    <h3>📋 Характеристики</h3>
    <div class="specs-grid">
      <div class="spec-item"><span>Бренд</span><span>{{ product?.brand || 'INK TATTOO' }}</span></div>
      <div class="spec-item"><span>Страна</span><span>{{ product?.country || 'Россия' }}</span></div>
      <div class="spec-item"><span>Гарантия</span><span>{{ product?.warranty || '6 месяцев' }}</span></div>
      <div class="spec-item"><span>Вес</span><span>{{ product?.weight || '0.5 кг' }}</span></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '../composables/useProducts'

const route = useRoute()
const { getProductById } = useProducts()
const product = computed(() => getProductById(parseInt(route.params.id)))
</script>

<style scoped>
.product-specs {
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  margin-top: var(--spacing-md);
}
.specs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-sm);
}
.spec-item {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-xs) 0;
  border-bottom: 1px solid var(--border-color);
}
.spec-item span:first-child { font-weight: 600; color: var(--text-secondary); }
.spec-item span:last-child { color: var(--text-primary); }
</style>