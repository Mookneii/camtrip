<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <nav class="site-nav" aria-label="Main navigation">
        <RouterLink class="brand" to="/" @click="menuOpen = false">
          <img src="/logo.png" alt="" />
          <span>cam<span class="brand-accent">trip</span></span>
        </RouterLink>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-label="Toggle navigation"
          @click="menuOpen = !menuOpen"
        >
          <span></span><span></span><span></span>
        </button>

        <div class="nav-links" :class="{ 'is-open': menuOpen }">
          <RouterLink to="/" @click="menuOpen = false">Explore</RouterLink>
          <RouterLink to="/trips" @click="menuOpen = false">My trips</RouterLink>
          <RouterLink class="nav-cta" to="/trips/new" @click="menuOpen = false">
            Plan a trip <span aria-hidden="true">↗</span>
          </RouterLink>
        </div>
      </nav>
    </header>

    <RouterView />

    <footer class="site-footer">
      <span class="footer-brand">cam<span>trip</span></span>
      <span>Find your own way through Cambodia.</span>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #18312e;
  background: #fbfaf6;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  --ink: #18312e;
  --muted: #71817b;
  --green: #176b55;
  --lime: #d9f078;
  --paper: #fbfaf6;
}

* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; }
button, input { font: inherit; }
a { color: inherit; }

.site-header {
  position: relative;
  z-index: 5;
  background: rgba(251, 250, 246, .96);
  border-bottom: 1px solid #e9ece4;
}
.site-nav {
  width: min(1180px, calc(100% - 48px));
  height: 78px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.brand {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  color: var(--ink);
  text-decoration: none;
  font: 800 22px 'Manrope', sans-serif;
  letter-spacing: -1.2px;
}
.brand img { width: 37px; height: 37px; object-fit: contain; }
.brand-accent, .footer-brand span { color: var(--green); }
.nav-links { display: flex; align-items: center; gap: 38px; }
.nav-links a {
  color: #596a64;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: color .2s ease;
}
.nav-links a:hover, .nav-links a.router-link-active { color: var(--green); }
.nav-links .nav-cta {
  color: white;
  background: var(--green);
  border-radius: 999px;
  padding: 12px 19px;
}
.nav-links .nav-cta:hover { background: #10533f; color: white; }
.nav-cta span { margin-left: 8px; color: var(--lime); }
.menu-toggle { display: none; }
.site-footer {
  width: min(1180px, calc(100% - 48px));
  margin: 68px auto 0;
  padding: 24px 0 32px;
  border-top: 1px solid #e5e9e1;
  display: flex;
  justify-content: space-between;
  color: #81908a;
  font-size: 13px;
}
.footer-brand { color: var(--ink); font: 800 16px 'Manrope', sans-serif; letter-spacing: -.7px; }

@media (max-width: 640px) {
  .site-nav { width: calc(100% - 36px); height: 68px; }
  .menu-toggle {
    display: grid; gap: 4px; padding: 10px; border: 0; background: transparent;
  }
  .menu-toggle span { width: 21px; height: 2px; background: var(--ink); border-radius: 2px; }
  .nav-links {
    display: none; position: absolute; top: 67px; left: 0; right: 0;
    padding: 16px 22px 22px; background: var(--paper); border-bottom: 1px solid #e9ece4;
    flex-direction: column; align-items: stretch; gap: 0;
  }
  .nav-links.is-open { display: flex; }
  .nav-links a { padding: 13px 4px; }
  .nav-links .nav-cta { margin-top: 8px; text-align: center; }
  .site-footer { width: calc(100% - 36px); margin-top: 48px; gap: 10px; flex-wrap: wrap; }
}
</style>
