import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PlaceDetailView from '../views/PlaceDetailView.vue'
import TripsView from '../views/TripsView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import CreateTripView from '../views/CreateTripView.vue'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/places/:id', name: 'place-detail', component: PlaceDetailView },
    { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
    { path: '/trips', name: 'trips', component: TripsView, meta: { requiresAuth: true } },
    { path: '/trips/new', name: 'create-trip', component: CreateTripView, meta: { requiresAuth: true } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

router.beforeEach((to) => {
  const authenticated = Boolean(localStorage.getItem('camtrip_access_token'))
  if (to.meta.requiresAuth && !authenticated) return { name: 'login', query: { redirect: to.fullPath } }
  if (to.meta.guestOnly && authenticated) return { name: 'home' }
})

export default router
