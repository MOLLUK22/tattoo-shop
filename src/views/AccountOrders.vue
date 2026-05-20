<!-- история заказов -->
 <template>
  <div class="account-orders">
    <h2>Мои заказы</h2>
    
    <div v-if="orders.length" class="orders-list">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-header">
          <div class="order-number">
            Заказ №{{ order.id }}
            <span class="order-date">{{ order.date }}</span>
          </div>
          <div class="order-status" :class="order.statusClass">
            {{ order.status }}
          </div>
        </div>
        
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-quantity">{{ item.quantity }} шт</span>
            <span class="item-price">{{ formatPrice(item.price * item.quantity) }} ₽</span>
          </div>
        </div>
        
        <div class="order-footer">
          <div class="order-total">
            Итого: <strong>{{ formatPrice(order.total) }} ₽</strong>
          </div>
          <button class="btn btn-outline btn-small" @click="repeatOrder(order.id)">
            Повторить заказ
          </button>
        </div>
      </div>
      
      <!-- Пагинация -->
      <div class="pagination">
        <button class="btn btn-outline btn-small" :disabled="currentPage === 1">←</button>
        <span class="page-info">{{ currentPage }} из {{ totalPages }}</span>
        <button class="btn btn-outline btn-small" :disabled="currentPage === totalPages">→</button>
      </div>
    </div>
    
    <div v-else class="no-orders">
      <span class="empty-icon">📦</span>
      <h3>У вас пока нет заказов</h3>
      <p>Перейдите в каталог, чтобы выбрать товары</p>
      <router-link to="/catalog" class="btn btn-primary">Перейти в каталог</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const currentPage = ref(1)
const totalPages = ref(3)

const orders = ref([
  {
    id: 12345,
    date: '15.03.2026',
    status: 'Доставлен',
    statusClass: 'delivered',
    items: [
      { id: 1, name: 'Тату-машинка Rotary', price: 8500, quantity: 1 },
      { id: 2, name: 'Набор игл (20 шт)', price: 1200, quantity: 2 }
    ],
    total: 10900
  },
  {
    id: 12344,
    date: '10.03.2026',
    status: 'В пути',
    statusClass: 'shipping',
    items: [
      { id: 3, name: 'Пигмент черный 30мл', price: 900, quantity: 3 },
      { id: 4, name: 'Перчатки нитриловые', price: 600, quantity: 1 }
    ],
    total: 3300
  },
  {
    id: 12343,
    date: '05.03.2026',
    status: 'Обработка',
    statusClass: 'processing',
    items: [
      { id: 5, name: 'Блок питания', price: 4500, quantity: 1 }
    ],
    total: 4500
  }
])

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const repeatOrder = (orderId) => {
  // alert(`Повтор заказа #${orderId}`)
}
</script>

<style scoped>
.account-orders h2 {
  margin-bottom: var(--spacing-lg);
  color: var(--warm-sand);
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.order-card {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--border-color);
  margin-bottom: var(--spacing-sm);
}

.order-number {
  font-weight: 600;
  font-size: 1.1rem;
}

.order-date {
  margin-left: var(--spacing-sm);
  font-weight: normal;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.order-status {
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  font-weight: 500;
}

.order-status.delivered {
  background: rgba(76, 175, 80, 0.1);
  color: #4caf50;
  border: 1px solid #4caf50;
}

.order-status.shipping {
  background: rgba(33, 150, 243, 0.1);
  color: #2196f3;
  border: 1px solid #2196f3;
}

.order-status.processing {
  background: rgba(255, 193, 7, 0.1);
  color: #ffc107;
  border: 1px solid #ffc107;
}

.order-items {
  margin-bottom: var(--spacing-sm);
}

.order-item {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: var(--spacing-md);
  padding: var(--spacing-xs) 0;
  color: var(--text-secondary);
}

.item-name {
  color: var(--text-primary);
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--spacing-sm);
  border-top: 1px solid var(--border-color);
}

.order-total {
  font-size: 1.1rem;
}

.order-total strong {
  color: var(--warm-sand);
  font-size: 1.2rem;
}

.no-orders {
  text-align: center;
  padding: var(--spacing-xl) 0;
}

.empty-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: var(--spacing-md);
  opacity: 0.5;
}

.no-orders h3 {
  margin-bottom: var(--spacing-xs);
}

.no-orders p {
  margin-bottom: var(--spacing-lg);
  color: var(--text-secondary);
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.page-info {
  color: var(--text-secondary);
}
</style>