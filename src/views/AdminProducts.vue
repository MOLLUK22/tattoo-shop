<template>
  <div class="admin-products">
    <div class="products-header">
      <h2>📦 Управление товарами</h2>
      <button class="btn btn-primary" @click="openAddModal">➕ Добавить товар</button>
    </div>

    <div class="products-stats">
      <div class="stat-badge">Всего: {{ allProducts.length }}</div>
      <div class="stat-badge">В наличии: {{ inStockCount }}</div>
      <div class="stat-badge">Нет в наличии: {{ outOfStockCount }}</div>
    </div>

    <div class="search-filter">
      <input type="text" v-model="searchQuery" placeholder="🔍 Поиск товаров..." class="search-input">
      <select v-model="categoryFilter" class="category-filter">
        <option value="">Все категории</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
    </div>

    <div class="products-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Товар</th>
            <th>Категория</th>
            <th>Цена</th>
            <th>Бренд</th>
            <th>Статус</th>
            <th>Популярный</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in filteredProducts" :key="product.id">
            <td>#{{ product.id }}</td>
            <td class="product-cell">
              <img v-if="product.image" :src="product.image" class="product-thumb" @error="handleImageError($event)">
              <span v-else class="product-icon">{{ product.icon || '📦' }}</span>
              <div>
                <strong>{{ product.name }}</strong>
                <p class="product-desc-preview">{{ product.description?.slice(0, 40) }}...</p>
              </div>
            </td>
            <td><span class="category-badge">{{ product.category }}</span></td>
            <td class="price-cell">{{ formatPrice(product.price) }} ₽</td>
            <td class="brand-cell">{{ product.brand || '—' }}</td>
            <td>
              <button class="stock-toggle" :class="{ inStock: product.inStock, outStock: !product.inStock }" @click="toggleStock(product.id)">
                {{ product.inStock ? '✓ В наличии' : '✗ Нет в наличии' }}
              </button>
            </td>
            <td class="text-center">
              <button class="popular-toggle" :class="{ isPopular: product.popular }" @click="togglePopular(product.id)">
                {{ product.popular ? '⭐' : '☆' }}
              </button>
            </td>
            <td class="actions-cell">
              <button class="action-btn edit" @click="openEditModal(product)">✏️</button>
              <button class="action-btn delete" @click="confirmDelete(product)">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="filteredProducts.length === 0" class="empty-state"><p>Товары не найдены</p></div>

    <!-- Модальное окно -->
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>{{ editingProduct ? '✏️ Редактировать товар' : '➕ Добавить товар' }}</h2>
          <button class="modal-close" @click="closeModal">✕</button>
        </div>
        <form @submit.prevent="saveProduct" class="modal-form">
          <div class="form-group" :class="{ error: errors.name }">
            <label>Название товара *</label>
            <input type="text" v-model="productForm.name" @blur="validateName">
            <span class="error-message" v-if="errors.name">{{ errors.name }}</span>
          </div>

          <div class="form-row">
            <div class="form-group" :class="{ error: errors.price }">
              <label>Цена (₽) *</label>
              <input type="number" v-model="productForm.price" @blur="validatePrice">
              <span class="error-message" v-if="errors.price">{{ errors.price }}</span>
            </div>
            <div class="form-group" :class="{ error: errors.category }">
              <label>Категория *</label>
              <select v-model="productForm.category" @blur="validateCategory">
                <option value="">Выберите</option>
                <option>Оборудование</option>
                <option>Расходники</option>
                <option>Краски</option>
                <option>Аксессуары</option>
              </select>
              <span class="error-message" v-if="errors.category">{{ errors.category }}</span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group"><label>Бренд</label><input type="text" v-model="productForm.brand" placeholder="Cheyenne, FK Irons..."></div>
            <div class="form-group"><label>Страна</label><input type="text" v-model="productForm.country" placeholder="Германия, США..."></div>
          </div>

          <div class="form-row">
            <div class="form-group"><label>Гарантия</label><input type="text" v-model="productForm.warranty" placeholder="12 месяцев"></div>
            <div class="form-group"><label>Вес</label><input type="text" v-model="productForm.weight" placeholder="0.5 кг"></div>
          </div>

          <div class="form-group"><label>Иконка (эмодзи) - если нет картинки</label><input type="text" v-model="productForm.icon" placeholder="📦" maxlength="2"></div>

          <div class="form-group"><label>📷 URL картинки товара</label><input type="text" v-model="productForm.image" placeholder="/images/products/machine.jpg"><small class="hint">Положи картинку в папку public/images/products/ и укажи путь</small></div>

          <div class="form-group"><label>Описание</label><textarea v-model="productForm.description" rows="4" placeholder="Подробное описание товара..."></textarea></div>

          <div class="form-row">
            <div class="form-group checkbox"><input type="checkbox" id="inStock" v-model="productForm.inStock"><label for="inStock">В наличии</label></div>
            <div class="form-group checkbox"><input type="checkbox" id="popular" v-model="productForm.popular"><label for="popular">Популярный</label></div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-outline" @click="closeModal">Отмена</button>
            <button type="submit" class="btn btn-primary">Сохранить</button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="notification.show" class="notification" :class="notification.type">{{ notification.message }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProducts } from '../composables/useProducts'
import { useModal } from '../composables/useModal'

const { allProducts, addProduct, updateProduct, deleteProduct, toggleStock, togglePopular, categories } = useProducts()
const { showNotification, showConfirm } = useModal()

const searchQuery = ref('')
const categoryFilter = ref('')
const showModal = ref(false)
const editingProduct = ref(null)

const productForm = ref({
  name: '', price: '', category: '', icon: '📦', image: '', description: '',
  brand: '', country: '', warranty: '', weight: '',
  inStock: true, popular: false
})
const errors = ref({ name: '', price: '', category: '' })
const notification = ref({ show: false, message: '', type: 'success' })

const handleImageError = (event) => {
  event.target.style.display = 'none'
  if (event.target.nextElementSibling) {
    event.target.nextElementSibling.style.display = 'flex'
  }
}

const filteredProducts = computed(() => {
  let result = allProducts.value
  if (categoryFilter.value) result = result.filter(p => p.category === categoryFilter.value)
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q))
  }
  return result
})

const inStockCount = computed(() => allProducts.value.filter(p => p.inStock).length)
const outOfStockCount = computed(() => allProducts.value.filter(p => !p.inStock).length)

const formatPrice = (price) => price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const showNotif = (msg, type = 'success') => {
  notification.value = { show: true, message: msg, type }
  setTimeout(() => notification.value.show = false, 3000)
}

const validateName = () => {
  if (!productForm.value.name.trim()) errors.value.name = 'Название обязательно'
  else errors.value.name = ''
}
const validatePrice = () => {
  const price = Number(productForm.value.price)
  if (!productForm.value.price) errors.value.price = 'Цена обязательна'
  else if (isNaN(price) || price <= 0) errors.value.price = 'Введите корректную цену'
  else errors.value.price = ''
}
const validateCategory = () => {
  if (!productForm.value.category) errors.value.category = 'Выберите категорию'
  else errors.value.category = ''
}
const isFormValid = () => {
  validateName()
  validatePrice()
  validateCategory()
  return !errors.value.name && !errors.value.price && !errors.value.category
}

const openAddModal = () => {
  editingProduct.value = null
  productForm.value = {
    name: '', price: '', category: '', icon: '📦', image: '', description: '',
    brand: '', country: '', warranty: '', weight: '',
    inStock: true, popular: false
  }
  errors.value = { name: '', price: '', category: '' }
  showModal.value = true
}

const openEditModal = (product) => {
  editingProduct.value = product
  productForm.value = {
    name: product.name, price: product.price, category: product.category, icon: product.icon || '📦',
    image: product.image || '', description: product.description || '',
    brand: product.brand || '', country: product.country || '', warranty: product.warranty || '', weight: product.weight || '',
    inStock: product.inStock, popular: product.popular
  }
  errors.value = { name: '', price: '', category: '' }
  showModal.value = true
}

const saveProduct = () => {
  if (!isFormValid()) {
    showNotif('Заполните обязательные поля', 'error')
    return
  }
  const productData = {
    name: productForm.value.name,
    price: Number(productForm.value.price),
    category: productForm.value.category,
    icon: productForm.value.icon || '📦',
    image: productForm.value.image,
    description: productForm.value.description,
    brand: productForm.value.brand,
    country: productForm.value.country,
    warranty: productForm.value.warranty,
    weight: productForm.value.weight,
    inStock: productForm.value.inStock,
    popular: productForm.value.popular
  }
  if (editingProduct.value) {
    updateProduct(editingProduct.value.id, productData)
    showNotif(`✅ Товар "${productData.name}" обновлён`)
  } else {
    addProduct(productData)
    showNotif(`✅ Товар "${productData.name}" добавлен`)
  }
  closeModal()
}

const confirmDelete = (product) => {
  showConfirm(`Удалить товар "${product.name}"?`, () => {
    deleteProduct(product.id)
    showNotif(`🗑️ Товар "${product.name}" удалён`, 'error')
  })
}

const closeModal = () => {
  showModal.value = false
  editingProduct.value = null
}
</script>

<style scoped>
.admin-products {
  margin-top: var(--spacing-lg);
  padding: 0 var(--spacing-lg);
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.products-stats {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.stat-badge {
  background: var(--bg-primary);
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  border: 1px solid var(--border-color);
}

.search-filter {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.search-input,
.category-filter {
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  flex: 1;
}

.products-table-wrapper {
  overflow-x: auto;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  margin-top: var(--spacing-md);
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.admin-table th,
.admin-table td {
  padding: var(--spacing-sm);
  text-align: left;
  border-bottom: 1px solid var(--border-color);
  vertical-align: middle;
}

.admin-table th {
  background: var(--bg-primary);
  color: var(--warm-sand);
}

.product-cell {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  min-width: 250px;
}

.product-thumb {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.product-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.stock-toggle {
  padding: 4px 12px;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
}

.stock-toggle.inStock {
  background: rgba(76, 175, 80, 0.2);
  color: #4caf50;
  border: 1px solid #4caf50;
}

.stock-toggle.outStock {
  background: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
}

.popular-toggle {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
}

.popular-toggle.isPopular {
  color: #ffc107;
}

.actions-cell {
  display: flex;
  gap: var(--spacing-xs);
}

.action-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  border: none;
}

.action-btn.edit {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
}

.action-btn.delete {
  background: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  width: 90%;
  max-width: 700px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--border-color);
}

.modal-header h2 {
  margin: 0;
  color: var(--warm-sand);
}

.modal-close {
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #f44336;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
}

.modal-close:hover {
  background: rgba(244, 67, 54, 0.1);
  transform: scale(1.1);
}

.modal-form {
  padding: var(--spacing-md);
}

.form-group {
  margin-bottom: var(--spacing-md);
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-xs);
  font-weight: 500;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
}

.form-group.error input,
.form-group.error select {
  border-color: #f44336;
}

.error-message {
  color: #f44336;
  font-size: 0.8rem;
  margin-top: 4px;
  display: block;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

.checkbox {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 0;
}

.checkbox input {
  width: auto;
}

.modal-footer {
  display: flex;
  justify-content: end;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
}

.modal-footer .btn-primary {
  background: var(--moss);
  color: var(--warm-sand);
  border: 1px solid var(--warm-sand);
}

.modal-footer .btn-primary:hover {
  background: var(--warm-sand);
  color: var(--bg-primary);
}

.modal-footer .btn-outline {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.modal-footer .btn-outline:hover {
  background: var(--bg-accent);
  border-color: var(--warm-sand);
  color: var(--warm-sand);
}

.notification {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 12px 24px;
  border-radius: var(--radius-md);
  color: white;
  z-index: 1100;
  animation: slideIn 0.3s;
}

.notification.success {
  background: #4caf50;
}

.notification.error {
  background: #f44336;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>