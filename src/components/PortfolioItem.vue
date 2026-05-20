<script setup>
defineProps(['item'])

const handleImageError = (e) => {
  e.target.style.display = 'none'
  e.target.parentNode.innerHTML = '<div class="image-placeholder">🎨</div>'
}
</script>

<template>
  <div class="portfolio-item">
    <div class="portfolio-image">
      <img v-if="item.image" :src="item.image" :alt="item.title" @error="handleImageError">
      <div v-else class="image-placeholder">🎨</div>
    </div>
    <div class="portfolio-item-content">
      <p class="portfolio-master">{{ item.master }}</p>
    </div>
  </div>
</template>