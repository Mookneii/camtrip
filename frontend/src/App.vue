<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const menuOpen = ref(false)
const auth = useAuthStore()
const router = useRouter()
function logout() { auth.logout(); router.push('/') }
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <nav class="site-nav" aria-label="Main navigation">
        <RouterLink class="brand" to="/" @click="menuOpen = false">
          <img src="/logo.png" alt="" />
          <span>cam<span class="brand-accent">trip</span></span>
        </RouterLink>
        <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-label="Toggle navigation" @click="menuOpen = !menuOpen"><span></span><span></span><span></span></button>
        <div class="nav-links" :class="{ 'is-open': menuOpen }">
          <RouterLink to="/" @click="menuOpen = false">Explore</RouterLink>
          <RouterLink v-if="auth.isAuthenticated" to="/trips" @click="menuOpen = false">My trips</RouterLink>
          <RouterLink v-else to="/login" @click="menuOpen = false">Sign in</RouterLink>
          <RouterLink v-if="auth.isAuthenticated" class="nav-cta" to="/trips/new" @click="menuOpen = false">Plan a trip <span>↗</span></RouterLink>
          <button v-if="auth.isAuthenticated" class="logout-button" @click="logout">Sign out</button>
          <RouterLink v-else class="nav-cta" to="/login?mode=register" @click="menuOpen = false">Start planning <span>↗</span></RouterLink>
        </div>
      </nav>
    </header>
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in"><component :is="Component" :key="route.fullPath" /></Transition>
    </RouterView>
    <footer class="site-footer"><span class="footer-brand">cam<span>trip</span></span><span>Find your own way through Cambodia.</span></footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root { font-family: 'DM Sans', sans-serif; color: #18312e; background: #fbfaf6; font-synthesis: none; text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased; --ink: #18312e; --muted: #71817b; --green: #176b55; --lime: #d9f078; --paper: #fbfaf6; }
* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; }
button, input { font: inherit; }
a { color: inherit; }
@keyframes page-enter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
@keyframes rise-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
@keyframes photo-drift { from { transform: scale(1); } to { transform: scale(1.07); } }
.page-enter-active { transition: opacity .24s ease, transform .24s ease; }
.page-leave-active { transition: opacity .14s ease, transform .14s ease; }
.page-enter-from { opacity: 0; transform: translateY(8px); }
.page-leave-to { opacity: 0; transform: translateY(-5px); }
.site-header { position: relative; z-index: 5; background: rgba(251,250,246,.96); border-bottom: 1px solid #e9ece4; }
.site-nav { width: min(1180px, calc(100% - 48px)); height: 78px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; }
.brand { display: inline-flex; gap: 10px; align-items: center; color: var(--ink); text-decoration: none; font: 800 22px 'Manrope', sans-serif; letter-spacing: -1.2px; }
.brand img { width: 37px; height: 37px; object-fit: contain; }
.brand-accent, .footer-brand span { color: var(--green); }
.nav-links { display: flex; align-items: center; gap: 34px; }
.nav-links a, .logout-button { color: #596a64; font-size: 14px; font-weight: 600; text-decoration: none; transition: color .2s; }
.nav-links a:hover, .nav-links a.router-link-active, .logout-button:hover { color: var(--green); }
.nav-links .nav-cta { color: white; background: var(--green); border-radius: 999px; padding: 12px 19px; }
.nav-links .nav-cta:hover { background: #10533f; color: white; }
.nav-cta span { margin-left: 8px; color: var(--lime); }
.logout-button { border: 0; background: transparent; cursor: pointer; }
.menu-toggle { display: none; }
.site-footer { width: min(1180px, calc(100% - 48px)); margin: 68px auto 0; padding: 24px 0 32px; border-top: 1px solid #e5e9e1; display: flex; justify-content: space-between; color: #81908a; font-size: 13px; }
.footer-brand { color: var(--ink); font: 800 16px 'Manrope', sans-serif; letter-spacing: -.7px; }
@media (max-width: 640px) {
  .site-nav { width: calc(100% - 36px); height: 68px; }
  .menu-toggle { display: grid; gap: 4px; padding: 10px; border: 0; background: transparent; }
  .menu-toggle span { width: 21px; height: 2px; background: var(--ink); border-radius: 2px; }
  .nav-links { display: none; position: absolute; top: 67px; left: 0; right: 0; padding: 16px 22px 22px; background: var(--paper); border-bottom: 1px solid #e9ece4; flex-direction: column; align-items: stretch; gap: 0; }
  .nav-links.is-open { display: flex; }
  .nav-links a, .logout-button { padding: 13px 4px; text-align: left; }
  .nav-links .nav-cta { margin-top: 8px; text-align: center; }
  .site-footer { width: calc(100% - 36px); margin-top: 48px; gap: 10px; flex-wrap: wrap; }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; } }
</style>
