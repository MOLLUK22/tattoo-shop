<template>
  <div class="product-reviews">
    <h3>💬 Отзывы</h3>
    <div v-if="reviews.length" class="reviews-list">
      <div v-for="rev in reviews" :key="rev.id" class="review-item">
        <strong>{{ rev.author }}</strong> <span class="rating">⭐ {{ rev.rating }}</span>
        <p>{{ rev.text }}</p>
        <small>{{ rev.date }}</small>
      </div>
    </div>
    <div v-else class="no-reviews"><p>Пока нет отзывов. Будьте первым!</p></div>
    <div v-if="isAuth" class="add-review">
      <h4>Оставить отзыв</h4>
      <form @submit.prevent="submitReview">
        <div class="form-group"><label>Оценка</label><select v-model="newReview.rating"><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option><option value="2">2 ★</option><option value="1">1 ★</option></select></div>
        <div class="form-group"><label>Текст отзыва</label><textarea v-model="newReview.text" rows="3" required></textarea></div>
        <button type="submit" class="btn btn-primary">Отправить</button>
      </form>
    </div>
    <div v-else class="login-prompt"><router-link to="/auth">Войдите</router-link>, чтобы оставить отзыв.</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import { useAuth } from '../composables/useAuth'
import { useModal } from '../composables/useModal'

const route = useRoute()
const { getProductById } = useProducts()
const { isAuth } = useAuth()
const { showNotification } = useModal()

const product = computed(() => getProductById(parseInt(route.params.id)))
const reviews = ref([{ id: 1, author: 'Иван', rating: 5, text: 'Отличный товар!', date: '2026-04-01' }])
const newReview = ref({ rating: 5, text: '' })

const submitReview = () => {
  if (!newReview.value.text.trim()) {
    showNotification('Введите текст отзыва', 'error')
    return
  }
  reviews.value.push({
    id: Date.now(),
    author: isAuth.value ? 'Пользователь' : 'Гость',
    rating: newReview.value.rating,
    text: newReview.value.text,
    date: new Date().toISOString().slice(0,10)
  })
  newReview.value.text = ''
  showNotification('Спасибо за отзыв!', 'success')
}
</script>

<style scoped>
.product-reviews {
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  margin-top: var(--spacing-md);
}
.review-item {
  border-bottom: 1px solid var(--border-color);
  padding: var(--spacing-sm) 0;
}
.rating {
  margin-left: var(--spacing-sm);
  color: gold;
}
.add-review, .login-prompt {
  margin-top: var(--spacing-lg);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
}
</style>