import { ref } from 'vue'
import { portfolio as initialPortfolio } from '../data/portfolio'

const portfolio = ref(initialPortfolio)

export function usePortfolio() {
  return { portfolio }
}

export const portfolioo = [
  { 
    id: 1, 
    title: 'Реализм - портрет', 
    master: 'Анна Смирнова', 
    image: '/images/work1.jpg' 
  },
  { 
    id: 2, 
    title: 'Традишнл - рукав', 
    master: 'Дмитрий Волков', 
    image: '/images/work2.jpg' 
  },
  { 
    id: 3, 
    title: 'Акварель - цветы', 
    master: 'Екатерина Иванова', 
    image: '/images/work3.jpg' 
  }
]