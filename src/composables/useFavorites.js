import { ref, watch, computed } from 'vue'

const FAVORITES_KEY = 'favorites-items'

const favorites = ref([])

const loadFavorites = () => {
  const stored = localStorage.getItem(FAVORITES_KEY)
  if (stored) {
    try {
      favorites.value = JSON.parse(stored)
    } catch (e) {
      console.error('Ошибка парсинга избранного')
      favorites.value = []
    }
  }
}
loadFavorites()

watch(favorites, (newVal) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(newVal))
}, { deep: true })

export function useFavorites() {
  const toggleFavorite = (product) => {
    const index = favorites.value.findIndex(item => item.id === product.id)
    if (index === -1) {
      favorites.value.unshift(product)
    } else {
      favorites.value.splice(index, 1)
    }
  }

  const isFavorite = (productId) => {
    return favorites.value.some(item => item.id === productId)
  }

  const removeFromFavorites = (productId) => {
    favorites.value = favorites.value.filter(item => item.id !== productId)
  }

  const clearFavorites = () => {
    favorites.value = []
  }

  const favoritesCount = computed(() => {
    return favorites.value.length
  })

  return {
    favorites,
    favoritesCount,
    toggleFavorite,
    isFavorite,
    removeFromFavorites,
    clearFavorites
  }
}