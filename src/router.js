import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Catalog from './views/Catalog.vue'
import ProductDetail from './views/ProductDetail.vue'
import Contacts from './views/Contacts.vue'
import Delivery from './views/Delivery.vue'
import Auth from './views/Auth.vue'
import Cart from './views/Cart.vue'
import Favorites from './views/Favorites.vue'
import About from './views/About.vue'
import Account from './views/Account.vue'
import AccountProfile from './views/AccountProfile.vue'
import AccountOrders from './views/AccountOrders.vue'
import Admin from './views/Admin.vue'
import AdminProducts from './views/AdminProducts.vue'
import AdminUsers from './views/AdminUsers.vue'
import AdminOrders from './views/AdminOrders.vue'
import NotFound from './views/NotFound.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/catalog', name: 'catalog', component: Catalog },
  { path: '/product/:id', name: 'product', component: ProductDetail },
  { path: '/contacts', name: 'contacts', component: Contacts },
  { path: '/delivery', name: 'delivery', component: Delivery },
  { path: '/about', name: 'about', component: About },
  { path: '/auth', name: 'auth', component: Auth },
  { path: '/cart', name: 'cart', component: Cart },
  { path: '/favorites', name: 'favorites', component: Favorites },
  
  { path: '/account', name: 'account', component: Account, meta: { requiresAuth: true } },
  { path: '/account/profile', name: 'account-profile', component: AccountProfile, meta: { requiresAuth: true } },
  { path: '/account/orders', name: 'account-orders', component: AccountOrders, meta: { requiresAuth: true } },
  
  { path: '/admin', name: 'admin', component: Admin, meta: { requiresAdmin: true } },
  { path: '/admin/products', name: 'admin-products', component: AdminProducts, meta: { requiresAdmin: true } },
  { path: '/admin/users', name: 'admin-users', component: AdminUsers, meta: { requiresAdmin: true } },
  { path: '/admin/orders', name: 'admin-orders', component: AdminOrders, meta: { requiresAdmin: true } },
  
  { path: '/:pathMatch(.*)*', name: 'notfound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const authUser = localStorage.getItem('auth-user')
  let isAdmin = false
  let isAuthenticated = false

  if (authUser) {
    try {
      const user = JSON.parse(authUser)
      isAuthenticated = true
      isAdmin = user.email === 'admin@tattoo.ru'
    } catch(e) {}
  }

  if (to.meta.requiresAdmin && !isAdmin) {
    next({ name: 'home' })
    return
  }

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'auth' })
    return
  }

  next()
})

export default router