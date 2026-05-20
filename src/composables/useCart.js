import { ref, watch, computed } from 'vue'

const CART_KEY = 'cart-items'

const items = ref([])

const loadCart = () => {
  const stored = localStorage.getItem(CART_KEY)
  if (stored) {
    try {
      items.value = JSON.parse(stored)
    } catch (e) {
      console.error('Ошибка парсинга корзины')
      items.value = []
    }
  }
}
loadCart()

watch(items, (newVal) => {
  localStorage.setItem(CART_KEY, JSON.stringify(newVal))
}, { deep: true })

export function useCart() {
  const addToCart = (product) => {
    const existing = items.value.find(item => item.id === product.id)
    if (existing) {
      existing.quantity += product.quantity || 1
    } else {
      items.value.unshift({ ...product, quantity: product.quantity || 1 })
    }
  }

  const removeFromCart = (productId) => {
    items.value = items.value.filter(item => item.id !== productId)
  }

  const updateQuantity = (productId, newQuantity) => {
    const item = items.value.find(item => item.id === productId)
    if (item && newQuantity > 0) {
      item.quantity = newQuantity
    } else if (item && newQuantity <= 0) {
      removeFromCart(productId)
    }
  }

  const clearCart = () => {
    items.value = []
  }

  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  const cartCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const refreshCart = () => {
    loadCart()
  }

  return {
    items,
    cartCount,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    refreshCart
  }
}