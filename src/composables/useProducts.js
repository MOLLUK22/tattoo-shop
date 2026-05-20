import { ref, computed, watch } from 'vue'

const PRODUCTS_KEY = 'shop-products'
const LAST_ID_KEY = 'last-product-id'

const defaultProducts = [
  { id: 1, name: 'Тату-машинка Rotary', price: 8500, category: 'Оборудование', icon: '⚙️', brand: 'Cheyenne', country: 'Германия', warranty: '24 месяца', weight: '0.4 кг', description: 'Профессиональная роторная машинка с бесшумным мотором. Идеальна для контуров и закрасов. Плавный ход, минимальная вибрация.', inStock: true, popular: true, image: '', reviews: [] },
  { id: 2, name: 'Тату-машинка Coil', price: 7200, category: 'Оборудование', icon: '🔧', brand: 'FK Irons', country: 'США', warranty: '12 месяцев', weight: '0.6 кг', description: 'Классическая индукционная машинка для контуров и закрасов. Мощная, надёжная.', inStock: true, popular: false, image: '', reviews: [] },
  { id: 3, name: 'Набор игл (20 шт)', price: 1200, category: 'Расходники', icon: '🪡', brand: 'Eternal', country: 'США', warranty: '—', weight: '0.1 кг', description: 'Стерильные иглы разных размеров. Индивидуальная упаковка.', inStock: true, popular: true, image: '', reviews: [] },
  { id: 4, name: 'Пигмент черный 30мл', price: 900, category: 'Краски', icon: '🖋️', brand: 'Intenze', country: 'США', warranty: '12 месяцев', weight: '0.08 кг', description: 'Высококачественный черный пигмент. Насыщенный цвет, гипоаллергенный.', inStock: true, popular: true, image: '', reviews: [] },
  { id: 5, name: 'Перчатки нитриловые (100 шт)', price: 600, category: 'Расходники', icon: '🧤', brand: 'Medicom', country: 'Китай', warranty: '—', weight: '0.3 кг', description: 'Прочные нитриловые перчатки. Размер M/L.', inStock: true, popular: false, image: '', reviews: [] },
  { id: 6, name: 'Блок питания', price: 4500, category: 'Оборудование', icon: '⚡', brand: 'Critical', country: 'США', warranty: '12 месяцев', weight: '0.8 кг', description: 'Стабилизированный блок питания с дисплеем. Регулировка напряжения 5-18В.', inStock: true, popular: true, image: '', reviews: [] }
]

const loadLastId = () => {
  const stored = localStorage.getItem(LAST_ID_KEY)
  if (stored) {
    return parseInt(stored)
  }
  const maxId = defaultProducts.length > 0
    ? Math.max(...defaultProducts.map(p => p.id))
    : 0
  return maxId
}

const loadProducts = () => {
  const stored = localStorage.getItem(PRODUCTS_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch(e) {
      return defaultProducts
    }
  }
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts))
  return defaultProducts
}

let lastId = loadLastId()
const products = ref(loadProducts())

const updateLastIdFromProducts = () => {
  if (products.value.length > 0) {
    const maxId = Math.max(...products.value.map(p => p.id))
    if (maxId > lastId) {
      lastId = maxId
      localStorage.setItem(LAST_ID_KEY, lastId)
    }
  }
}
updateLastIdFromProducts()

watch(products, (newVal) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(newVal))
}, { deep: true })

export function useProducts() {
  const searchQuery = ref('')
  const selectedCategory = ref('')

  const categories = computed(() => [...new Set(products.value.map(p => p.category))])

  const filteredProducts = computed(() => {
    let result = products.value
    if (selectedCategory.value) result = result.filter(p => p.category === selectedCategory.value)
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q))
    }
    return result
  })

  const popularProducts = computed(() => products.value.filter(p => p.popular).slice(0, 6))

  const getProductById = (id) => products.value.find(p => p.id === id)

  const addProduct = (productData) => {
    lastId++
    localStorage.setItem(LAST_ID_KEY, lastId)
    const newProduct = {
      id: lastId,
      ...productData,
      reviews: productData.reviews || [],
      createdAt: new Date().toISOString(),
    }
    products.value.push(newProduct)
    return newProduct
  }

  const updateProduct = (id, updatedData) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updatedData }
      return products.value[index]
    }
    return null
  }

  const deleteProduct = (id) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value.splice(index, 1)
      return true
    }
    return false
  }

  const toggleStock = (id) => {
    const product = getProductById(id)
    if (product) product.inStock = !product.inStock
  }

  const togglePopular = (id) => {
    const product = getProductById(id)
    if (product) product.popular = !product.popular
  }

  const addReview = (productId, review) => {
    const product = getProductById(productId)
    if (product) {
      if (!product.reviews) product.reviews = []
      product.reviews.unshift({
        id: Date.now(),
        author: review.author,
        rating: review.rating,
        text: review.text,
        date: new Date().toISOString().slice(0, 10)
      })
      return true
    }
    return false
  }

  const getStats = computed(() => ({
    total: products.value.length,
    inStock: products.value.filter(p => p.inStock).length,
    outOfStock: products.value.filter(p => !p.inStock).length,
    categories: categories.value.length,
    totalValue: products.value.reduce((sum, p) => sum + p.price, 0)
  }))

  return {
    products: filteredProducts,
    allProducts: products,
    popularProducts,
    searchQuery,
    selectedCategory,
    categories,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleStock,
    togglePopular,
    addReview,
    getStats
  }
}