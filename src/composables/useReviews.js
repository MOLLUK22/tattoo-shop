import { ref } from 'vue'
import { reviews as initialReviews } from '../data/reviews'

const reviews = ref(initialReviews)


export const reviewss = [
  { 
    id: 1, 
    author: 'Иван', 
    text: 'Лучший салон в городе! Делал рукав, результатом очень доволен. Мастера настоящие художники.', 
    date: '15.01.2026' 
  },
  { 
    id: 2, 
    author: 'Мария', 
    text: 'Очень чисто, стерильно, мастера приятные в общении. Обязательно приду ещё!', 
    date: '01.02.2026' 
  },
  { 
    id: 3, 
    author: 'Алексей', 
    text: 'Заказывал оборудование, всё пришло быстро, всё оригинальное. Рекомендую!', 
    date: '10.02.2026' 
  }
]

export function useReviews() {
  return { reviews }
}
