import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ContactView from '../views/ContactView.vue'
import NewContactView from '../views/NewContactView.vue'
import EditContactView from '../views/EditContactView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/contact/:id', component: ContactView },
  { path: '/new', component: NewContactView },
  { path: '/contact/:id/edit', component: EditContactView },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
