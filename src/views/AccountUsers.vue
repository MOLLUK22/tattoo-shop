<template>
  <div class="account-users">
    <h2>👥 Управление пользователями</h2>
    <p class="users-count">Всего зарегистрировано: {{ users.length }} пользователей</p>
    
    <div class="users-table-wrapper">
      <table class="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Имя</th>
            <th>Email</th>
            <th>Дата регистрации</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>#{{ user.id }}</td>
            <td><strong>{{ user.name }}</strong></td>
            <td>{{ user.email }}</td>
            <td>{{ formatDate(user.createdAt) }}</td>
            <td class="actions-cell">
              <button class="action-btn delete" @click="deleteUser(user.id)">🗑️</button>
            </td>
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
  if (stored) {
    try {
      users.value = JSON.parse(stored)
    } catch(e) {
      users.value = []
    }
  }
}

const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('ru-RU')
}

const deleteUser = (id) => {
  if (confirm('Удалить пользователя?')) {
    let allUsers = JSON.parse(localStorage.getItem('registered-users') || '[]')
    allUsers = allUsers.filter(u => u.id !== id)
    localStorage.setItem('registered-users', JSON.stringify(allUsers))
    loadUsers()
  }
}

onMounted(loadUsers)
</script>

<style scoped>
.account-users h2 {
  margin-bottom: var(--spacing-xs);
  color: var(--warm-sand);
}
.users-count {
  color: var(--text-secondary);
  margin-bottom: var(--spacing-lg);
}
.users-table-wrapper {
  overflow-x: auto;
}
.users-table {
  width: 100%;
  border-collapse: collapse;
}
.users-table th,
.users-table td {
  padding: var(--spacing-sm);
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}
.users-table th {
  background: var(--bg-primary);
  color: var(--warm-sand);
}
.actions-cell {
  display: flex;
  gap: var(--spacing-xs);
}
.action-btn.delete {
  background: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
  padding: 4px 12px;
  border-radius: var(--radius-sm);
  cursor: pointer;
}
.action-btn.delete:hover {
  background: #f44336;
  color: white;
}
</style>