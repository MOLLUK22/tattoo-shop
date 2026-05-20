const storedGoods = JSON.parse(localStorage.getItem("goods") || "null")

export const products = [
  { 
    id: 1, 
    name: 'Тату-машинка Rotary', 
    price: 8500, 
    image: '/images/machine.jpg', 
    icon: '⚙️',
    description: 'Профессиональная роторная машинка для тату. Бесшумная, мощная, с плавной регулировкой.' 
  },
  { 
    id: 2, 
    name: 'Набор игл (20 шт)', 
    price: 1200, 
    image: '/images/igl.jpg', 
    icon: '🪡',
    description: 'Стерильные иглы разных размеров. Индивидуальная упаковка, одноразовые.' 
  },
  { 
    id: 3, 
    name: 'Пигмент черный 30мл', 
    price: 900, 
    image: '/images/ink.jpg', 
    icon: '🖋️',
    description: 'Высококачественный черный пигмент. Насыщенный цвет, гипоаллергенный.' 
  },
  { 
    id: 4, 
    name: 'Перчатки нитриловые (100 шт)', 
    price: 600, 
    image: '/images/gloves.jpg', 
    icon: '🧤',
    description: 'Прочные нитриловые перчатки. Размер M/L, медицинского класса.' 
  }
]

// в json храниться в local storage