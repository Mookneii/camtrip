<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { getTrips, type Trip } from '../api/trips'
import { ApiError } from '../api/http'

const trips = ref<Trip[]>([])
const loading = ref(true)
const error = ref('')
const totalBudget = computed(() => trips.value.reduce((sum, trip) => sum + Number(trip.budget), 0))
const dateLabel = (date: string) => new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${date.slice(0, 10)}T00:00:00`))

async function loadTrips() {
  loading.value = true
  error.value = ''
  try { trips.value = await getTrips() }
  catch (cause) { error.value = cause instanceof ApiError && cause.status === 401 ? 'Your session has expired. Please sign in again.' : cause instanceof Error ? cause.message : 'Failed to load trips.' }
  finally { loading.value = false }
}
onMounted(loadTrips)
</script>

<template>
  <main class="trips-page">
    <section class="trips-banner">
      <div><p class="eyebrow">YOUR JOURNEY, YOUR WAY</p><h1>My <em>trips.</em></h1><p class="banner-copy">The plans, the places, and all the little moments in between.</p></div>
      <RouterLink class="primary-link" to="/trips/new">Plan a new trip <span>↗</span></RouterLink>
      <span class="banner-stamp" aria-hidden="true">✳</span>
    </section>
    <section class="trips-content">
      <div class="stats-row"><div class="stat"><span>PLANNED GETAWAYS</span><strong>{{ trips.length.toString().padStart(2, '0') }}</strong></div><div class="stat"><span>TOTAL BUDGET</span><strong>${{ totalBudget.toLocaleString() }}</strong></div><p class="stats-note">Every great journey begins with a plan.</p></div>
      <p v-if="loading" class="empty-state">Gathering your travel plans...</p>
      <div v-else-if="error" class="empty-state"><p>{{ error }}</p><button class="outline-button" @click="loadTrips">Try again</button></div>
      <div v-else-if="trips.length === 0" class="empty-state empty-card"><span class="empty-icon">✦</span><h2>Your next adventure is waiting.</h2><p>Start with a destination, a few dates, and a little curiosity.</p><RouterLink class="primary-link" to="/trips/new">Create your first trip <span>→</span></RouterLink></div>
      <div v-else class="trip-grid">
        <article v-for="(trip, index) in trips" :key="trip.id" class="trip-card" :style="{ animationDelay: `${index * 80}ms` }">
          <div class="trip-card-top"><span class="trip-number">TRIP {{ String(index + 1).padStart(2, '0') }}</span><span class="trip-orbit">✳</span></div>
          <h2>{{ trip.title }}</h2><p class="trip-dates">{{ dateLabel(trip.startDate) }} <span>—</span> {{ dateLabel(trip.endDate) }}</p>
          <div class="trip-card-foot"><span>YOUR BUDGET</span><strong>${{ Number(trip.budget).toLocaleString() }}</strong></div>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.trips-page { animation: page-enter .55s both; }
.trips-banner { position: relative; overflow: hidden; min-height: 270px; padding: 55px max(24px, calc((100vw - 1180px) / 2)); display: flex; align-items: center; justify-content: space-between; gap: 30px; color: #fff; background: #173a35; }
.trips-banner::after { content: ''; position: absolute; width: 450px; height: 450px; border: 1px solid rgba(217,240,120,.18); border-radius: 50%; right: 12%; top: -300px; box-shadow: 0 0 0 42px rgba(217,240,120,.035), 0 0 0 88px rgba(217,240,120,.025); }
.trips-banner > div, .primary-link { position: relative; z-index: 1; }
.eyebrow { margin: 0 0 12px; color: #d9f078; font-size: 10px; font-weight: 700; letter-spacing: 2px; }
h1 { margin: 0; font: 600 clamp(45px, 6vw, 62px)/1.05 'Manrope', sans-serif; letter-spacing: -2px; }
h1 em { font-weight: 400; }
.banner-copy { color: rgba(255,255,255,.72); font-size: 14px; }
.primary-link { display: inline-flex; align-items: center; gap: 19px; padding: 13px 18px; border-radius: 999px; background: #d9f078; color: #18312e; font-size: 12px; font-weight: 700; text-decoration: none; transition: transform .2s; }
.primary-link:hover { transform: translateY(-2px); }
.primary-link span { font-size: 16px; }
.banner-stamp { position: absolute; right: 33%; top: 25%; color: rgba(217,240,120,.65); font-size: 45px; animation: slow-spin 20s linear infinite; }
@keyframes slow-spin { to { transform: rotate(360deg); } }
.trips-content { width: min(1180px, calc(100% - 48px)); margin: 0 auto; }
.stats-row { display: flex; align-items: center; gap: 52px; padding: 27px 0; border-bottom: 1px solid #e7ebe3; }
.stat { display: grid; gap: 5px; }.stat span, .trip-card-foot span { color: #87948e; font-size: 9px; letter-spacing: 1.2px; font-weight: 700; }.stat strong { color: #21463c; font: 700 23px 'Manrope', sans-serif; }
.stats-note { margin-left: auto; color: #8a9690; font-size: 12px; }
.trip-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; padding-top: 30px; }
.trip-card { min-height: 208px; padding: 22px; border: 1px solid #e3e9e1; border-radius: 10px; background: #fff; animation: rise-in .55s both; transition: transform .2s, box-shadow .2s; }
.trip-card:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(24,49,46,.08); }
.trip-card-top { display: flex; justify-content: space-between; color: #82918a; }.trip-number { font-size: 9px; letter-spacing: 1.4px; font-weight: 700; }.trip-orbit { color: #9abd5e; font-size: 21px; }
.trip-card h2 { margin: 22px 0 6px; font: 700 21px 'Manrope', sans-serif; letter-spacing: -.7px; }.trip-dates { color: #7c8983; font-size: 12px; }.trip-dates span { color: #b8c2bb; padding: 0 4px; }
.trip-card-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 25px; padding-top: 13px; border-top: 1px solid #edf0ea; }.trip-card-foot strong { color: #176b55; font: 700 16px 'Manrope', sans-serif; }
.empty-state { min-height: 200px; display: grid; place-content: center; justify-items: center; gap: 10px; color: #77857f; text-align: center; font-size: 13px; }.empty-card { min-height: 320px; }.empty-icon { color: #9abd5e; font-size: 30px; }.empty-state h2 { margin: 0; color: #18312e; font: 600 23px 'Manrope', sans-serif; letter-spacing: -.7px; }.empty-state p { margin: 0 0 8px; }.outline-button { padding: 10px 16px; border: 1px solid #176b55; border-radius: 20px; background: transparent; color: #176b55; cursor: pointer; }
@media (max-width: 760px) { .trips-banner { min-height: 270px; align-items: flex-start; flex-direction: column; justify-content: center; padding: 36px 24px; gap: 18px; }.banner-stamp { right: 10%; top: 15%; }.stats-row { gap: 22px; flex-wrap: wrap; }.stats-note { width: 100%; margin: 0; }.trip-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 520px) { .trips-content { width: calc(100% - 36px); }.trip-grid { grid-template-columns: 1fr; }.stat strong { font-size: 19px; } }
</style>
