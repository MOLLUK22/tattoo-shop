import { ref } from 'vue'
import { masters as initialMasters } from '../data/masters'

const masters = ref(initialMasters)

export const mastesrs = [
  { 
    id: 1, 
    name: 'Анна Смирнова', 
    style: 'Реализм', 
    experience: 8, 
    image: '/images/master1.jpg' 
  },
  { 
    id: 2, 
    name: 'Дмитрий Волков', 
    style: 'Традишнл', 
    experience: 12, 
    image: '/images/master2.jpg' 
  },
  { 
    id: 3, 
    name: 'Екатерина Иванова', 
    style: 'Акварель', 
    experience: 5, 
    image: '/images/master3.jpg' 
  }
]
export function useMasters() {
  return { masters }
}