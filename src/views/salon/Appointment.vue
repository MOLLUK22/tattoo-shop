<template>
  <div class="appointment">
    <h2>Запись на сеанс</h2>
    <form @submit.prevent="submitForm" class="appointment-form">
      <div class="form-group">
        <label>Ваше имя*</label>
        <input type="text" v-model="form.name" required>
      </div>
      <div class="form-group">
        <label>Телефон*</label>
        <input type="tel" v-model="form.phone" required>
      </div>
      <div class="form-group">
        <label>Желаемая дата*</label>
        <input type="date" v-model="form.date" required>
      </div>
      <div class="form-group">
        <label>Предпочитаемый мастер</label>
        <select v-model="form.masterId">
          <option value="">Любой мастер</option>
          <option v-for="master in masters" :key="master.id" :value="master.id">
            {{ master.name }} ({{ master.style }})
          </option>
        </select>
      </div>
      <div class="form-group">
        <label>Описание эскиза</label>
        <textarea v-model="form.description" rows="4" placeholder="Опишите, что вы хотите"></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-large">Записаться</button>
    </form>
    <div v-if="submitted" class="success-message">
      ✨ Спасибо! Мы свяжемся с вами для подтверждения записи.
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useMasters } from '../../composables/useMasters'

const { masters } = useMasters()
const form = reactive({ name: '', phone: '', date: '', masterId: '', description: '' })
const submitted = ref(false)

const submitForm = () => {
  console.log('Запись:', form)
  submitted.value = true
  form.name = ''; form.phone = ''; form.date = ''; form.masterId = ''; form.description = ''
  setTimeout(() => { submitted.value = false }, 5000)
}
</script>

<style scoped>
.appointment-form {
  max-width: 600px;
  margin: var(--spacing-md) auto;
}
.success-message {
  max-width: 600px;
  margin: var(--spacing-md) auto;
  padding: var(--spacing-md);
  background: linear-gradient(135deg, var(--neon-pink), var(--neon-blue));
  color: var(--bg-primary);
  border-radius: var(--radius-md);
  text-align: center;
  font-weight: bold;
  animation: fadeIn 0.5s;
}
</style>