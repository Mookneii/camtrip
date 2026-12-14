<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import DestinationCard from '../components/DestinationCard.vue'
import { usePlacesStore } from '../stores/places'

const placesStore = usePlacesStore()
const search = ref('')
const router = useRouter()

onMounted(() => placesStore.fetchPlaces())

const visible = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  return placesStore.places.filter((place) =>
    `${place.name} ${place.province} ${place.description}`.toLowerCase().includes(keyword),
  )
})

function onSelect(id: number) {
  router.push(`/places/${id}`)
}
</script>

<template>
  <main>
    <section class="hero">
      <div class="hero-image" aria-hidden="true"></div>
      <div class="hero-content">
        <p class="eyebrow"><span></span> YOUR NEXT STORY STARTS HERE</p>
        <h1>Take the scenic<br />route <em>through Cambodia.</em></h1>
        <p class="hero-copy">Ancient wonders, quiet coastlines, and little places you’ll wish you found sooner.</p>
        <a class="hero-link" href="#destinations">Find your destination <span>↓</span></a>
      </div>
      <div class="hero-note"><span class="note-dot"></span> Made for curious travelers</div>
      <div class="hero-index">01 <span>/</span> 03</div>
    </section>

    <section id="destinations" class="discovery content-width">
      <div class="section-heading">
        <div>
          <p class="eyebrow section-eyebrow">A GOOD PLACE TO BEGIN</p>
          <h2>Find your <em>somewhere.</em></h2>
          <p class="section-copy">A few favorite corners of Cambodia, picked for your next escape.</p>
        </div>
        <label class="search-box">
          <span class="search-icon" aria-hidden="true">⌕</span>
          <input v-model="search" type="search" placeholder="Search places or provinces" aria-label="Search destinations" />
          <kbd>⌘ K</kbd>
        </label>
      </div>

      <div v-if="placesStore.loading" class="status-message"><span class="loader"></span> Finding beautiful places...</div>
      <div v-else-if="placesStore.error" class="status-panel">
        <p>{{ placesStore.error }}</p>
        <button class="retry-button" @click="placesStore.fetchPlaces()">Try again <span>↗</span></button>
      </div>
      <div v-else-if="placesStore.loaded && placesStore.places.length === 0" class="status-panel">
        <p>No destinations available just yet. Check back soon.</p>
      </div>
      <template v-else-if="placesStore.loaded">
        <div v-if="visible.length" class="destination-grid">
          <DestinationCard v-for="(place, index) in visible" :key="place.id" :destination="place" :index="index + 1" @select="onSelect" />
        </div>
        <div v-else class="status-panel"><p>No places match “{{ search }}”. Try another search.</p></div>
      </template>
    </section>
  </main>
</template>

<style scoped>
.content-width { width: min(1180px, calc(100% - 48px)); margin-inline: auto; }
.hero {
  min-height: 490px; position: relative; overflow: hidden; display: flex; align-items: center;
  background: #173a35; color: white;
}
.hero-image {
  position: absolute; inset: 0;
  background-image: linear-gradient(90deg, rgba(10, 36, 33, .88) 0%, rgba(10, 36, 33, .68) 44%, rgba(10, 36, 33, .08) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/1920px-Angkor_Wat.jpg');
  background-size: cover; background-position: center 48%; transform: scale(1.01);
}
.hero-content { width: min(1180px, calc(100% - 48px)); margin: 0 auto; position: relative; z-index: 1; padding: 62px 0 72px; }
.eyebrow { margin: 0 0 18px; font-size: 10px; font-weight: 700; letter-spacing: 2px; }
.hero .eyebrow { color: #e1f18d; display: flex; align-items: center; gap: 10px; }
.hero .eyebrow span, .note-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #d9f078; }
h1, h2 { font-family: 'Manrope', sans-serif; letter-spacing: -2.4px; }
h1 { max-width: 720px; margin: 0; font-size: clamp(42px, 6vw, 68px); line-height: 1.08; font-weight: 600; }
h1 em, h2 em { font-weight: 400; font-style: italic; }
.hero-copy { max-width: 420px; margin: 20px 0 29px; color: rgba(255,255,255,.78); line-height: 1.7; font-size: 15px; }
.hero-link { display: inline-flex; align-items: center; gap: 17px; color: var(--ink); background: var(--lime); border-radius: 999px; padding: 13px 18px; font-size: 13px; font-weight: 700; text-decoration: none; }
.hero-link span { font-size: 17px; }
.hero-note { position: absolute; z-index: 1; right: max(24px, calc((100vw - 1180px) / 2)); bottom: 27px; display: flex; align-items: center; gap: 9px; font-size: 11px; color: rgba(255,255,255,.82); }
.hero-index { position: absolute; z-index: 1; right: max(24px, calc((100vw - 1180px) / 2)); top: 30px; font: 600 12px 'Manrope', sans-serif; letter-spacing: 1px; }
.hero-index span { color: #d9f078; padding: 0 5px; }
.discovery { padding-top: 72px; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 28px; }
.section-eyebrow { color: var(--green); margin-bottom: 10px; }
h2 { font-size: clamp(30px, 4vw, 43px); line-height: 1.15; margin: 0; font-weight: 600; }
.section-copy { margin: 11px 0 0; color: var(--muted); font-size: 14px; }
.search-box { width: min(340px, 100%); height: 49px; display: flex; align-items: center; gap: 10px; padding: 0 13px; border: 1px solid #e1e7de; border-radius: 9px; background: white; color: #81908a; }
.search-icon { font-size: 26px; line-height: 1; transform: rotate(-20deg); }
.search-box input { width: 100%; border: 0; outline: 0; color: var(--ink); background: transparent; font-size: 12px; }
.search-box input::placeholder { color: #9aa7a1; }
kbd { white-space: nowrap; font-size: 10px; padding: 4px 5px; border: 1px solid #e8ece6; border-radius: 4px; background: #fafbf8; }
.destination-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
.status-message { min-height: 130px; display: flex; justify-content: center; align-items: center; gap: 12px; color: var(--muted); font-size: 14px; }
.loader { width: 16px; height: 16px; border: 2px solid #dbe5dd; border-top-color: var(--green); border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.status-panel { min-height: 125px; display: flex; justify-content: center; align-items: center; gap: 14px; color: var(--muted); font-size: 14px; }
.retry-button { color: white; background: var(--green); border: 0; border-radius: 999px; padding: 10px 16px; cursor: pointer; }
.retry-button span { color: var(--lime); margin-left: 8px; }
@media (max-width: 820px) {
  .destination-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .section-heading { align-items: start; flex-direction: column; }
  .search-box { width: 100%; }
}
@media (max-width: 560px) {
  .content-width, .hero-content { width: calc(100% - 36px); }
  .hero { min-height: 470px; }
  .hero-image { background-position: 57% center; }
  h1 { font-size: 43px; letter-spacing: -1.8px; }
  .hero-note { left: 18px; right: auto; font-size: 10px; }
  .hero-index { right: 18px; }
  .discovery { padding-top: 52px; }
  .destination-grid { grid-template-columns: 1fr; gap: 16px; }
  .status-panel { flex-direction: column; text-align: center; padding: 20px; }
}
</style>
