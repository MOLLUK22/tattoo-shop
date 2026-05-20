<script setup>
defineProps(['master'])

const handleImageError = (e) => {
  e.target.style.display = 'none'
  e.target.parentNode.innerHTML = '<div class="image-placeholder">👤</div>'
}
</script>

<template>
  <div class="master-card">
    <div class="master-image">
      <img v-if="master.image" :src="master.image" :alt="master.name" @error="handleImageError">
      <div v-else class="image-placeholder">👤</div>
    </div>
    <h3>{{ master.name }}</h3>
    <p class="master-style">{{ master.style }}</p>
    <p class="master-experience">Стаж: {{ master.experience }} лет</p>
  </div>
</template>

