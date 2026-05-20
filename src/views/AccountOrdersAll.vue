<!-- хрень для ОООдмина -->
<template>
  <div class="account-orders-all">
    <h2>🛒 Все заказы</h2>

    <div v-if="orders.length" class="orders-list">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-header">
          <span class="order-number">Заказ #{{ order.id }}</span>
          <span class="order-date">{{ order.date }}</span>
          <span class="order-customer">{{ order.customer }}</span>
          <select v-model="order.status" class="status-select" :class="order.status">
            <option>Новый</option>
            <option>В обработке</option>
            <option>Оплачен</option>
            <option>Доставлен</option>
          </select>
        </div>
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id">
            {{ item.name }} x{{ item.quantity }} = {{ formatPrice(item.price * item.quantity) }} ₽
          </div>
        </div>
        <div class="order-total">Итого: {{ formatPrice(order.total) }} ₽</div>
      </div>
    </div>
    <div v-else class="empty">Нет заказов</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const orders = ref([
  { id: 1001, date: '15.03.2026', customer: 'Иван', status: 'Новый', items: [{ name: 'Тату-машинка', price: 8500, quantity: 1 }], total: 8500 }
])

const formatPrice = (price) => price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
</script>

<style scoped>
.order-card {
  background: var(--bg-primary);
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 15px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 10px;
}

.order-number {
  font-weight: bold;
  color: var(--warm-sand);
}

.status-select {
  padding: 2px 8px;
  border-radius: 20px;
}

.status-select.Новый {
  color: #ffc107;
}

.order-total {
  text-align: right;
  font-weight: bold;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--border-color);
}

.empty {
  text-align: center;
  padding: 40px;
}
</style>