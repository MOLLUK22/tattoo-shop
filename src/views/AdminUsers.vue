<template>
  <div class="admin-users">
    <h2>👥 Управление пользователями</h2>
    <div class="users-table-wrapper">
      <table class="users-table">
        <thead>
          <tr><th>ID</th><th>Имя</th><th>Email</th><th>Дата регистрации</th><th>Действия</th></tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>#{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>{{ formatDate(user.createdAt) }}</td>
            <td><button class="action-btn delete" @click="deleteUser(user.id)">🗑️</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const users = ref([])

const loadUsers = () => {
  const stored = localStorage.getItem('registered-users')
  if (stored) users.value = JSON.parse(stored)
}
const formatDate = (date) => date ? new Date(date).toLocaleDateString('ru-RU') : '—'
const deleteUser = (id) => {
  if (confirm('Удалить пользователя?')) {
    let all = JSON.parse(localStorage.getItem('registered-users') || '[]')
    all = all.filter(u => u.id !== id)
    localStorage.setItem('registered-users', JSON.stringify(all))
    loadUsers()
  }
}
onMounted(loadUsers)
</script>

<style scoped>
.admin-users h2 { margin-bottom: var(--spacing-lg); }
.users-table { width: 100%; border-collapse: collapse; }
.users-table th, .users-table td { padding: var(--spacing-sm); border-bottom: 1px solid var(--border-color); text-align: left; }
.action-btn.delete { background: rgba(244,67,54,0.2); color: #f44336; border: 1px solid #f44336; padding: 4px 8px; border-radius: 4px; cursor: pointer; }
</style>