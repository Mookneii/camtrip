<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getPlaceById } from '../api/places'
import type { Destination } from '../types'
import { ApiError } from '../api/http'

const route = useRoute()
const place = ref<Destination | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

async function fetchPlace() {
  loading.value = true
  error.value = null
  place.value = null
  try {
    const id = Number(route.params.id)
    if (!Number.isInteger(id) || id <= 0) throw new Error('Invalid destination ID.')
    place.value = await getPlaceById(id)
  } catch (cause) {
    error.value = cause instanceof ApiError && cause.status === 404 ? 'Destination not found.' : cause instanceof Error ? cause.message : 'Failed to load destination.'
  } finally { loading.value = false }
}
watch(() => route.params.id, fetchPlace, { immediate: true })
</script>

<template>
  <main class="place-page">
    <RouterLink class="back-link" to="/">← Back to exploring</RouterLink>
    <p v-if="loading" class="place-status">Finding this special place...</p>
    <section v-else-if="error" class="place-status error-state"><h1>We couldn't find that destination.</h1><p>{{ error }}</p><RouterLink class="action-link" to="/">Explore destinations <span>→</span></RouterLink></section>
    <article v-else-if="place" class="place-layout">
      <div class="place-visual"><img :src="place.imageUrl" :alt="place.name" class="place-image" /><span class="photo-label">CAMBODIA · {{ place.province.toUpperCase() }}</span><span class="photo-spark">✳</span></div>
      <div class="place-copy"><p class="eyebrow">A PLACE TO REMEMBER</p><h1>{{ place.name }}<span>.</span></h1><p class="place-description">{{ place.description }}</p><div class="place-meta"><div><span>PROVINCE</span><strong>{{ place.province }}</strong></div><div><span>ESTIMATED DAY COST</span><strong>${{ place.estimatedCost }} <small>/ person</small></strong></div></div><RouterLink class="action-link" to="/trips/new">Add to a trip <span>↗</span></RouterLink><p class="small-note">A little planning leaves plenty of room for discovery.</p></div>
    </article>
  </main>
</template>

<style scoped>
.place-page { width: min(1180px, calc(100% - 48px)); margin: 33px auto 70px; animation: page-enter .55s both; }
.back-link { color: #73827b; font-size: 12px; text-decoration: none; }.back-link:hover { color: #176b55; }
.place-layout { display: grid; grid-template-columns: 1.12fr .88fr; gap: clamp(35px, 7vw, 100px); align-items: center; margin-top: 30px; }
.place-visual { height: min(560px, 65vw); min-height: 360px; position: relative; overflow: hidden; border-radius: 12px; background: #dfe8dd; animation: rise-in .65s both; }
.place-visual::after { content: ''; position: absolute; inset: 55% 0 0; background: linear-gradient(transparent, rgba(9,30,28,.55)); }
.place-image { width: 100%; height: 100%; object-fit: cover; transition: transform .7s ease; }.place-visual:hover .place-image { transform: scale(1.035); }
.photo-label, .photo-spark { z-index: 1; position: absolute; bottom: 20px; color: white; }.photo-label { left: 20px; font-size: 9px; letter-spacing: 1.4px; }.photo-spark { right: 21px; font-size: 21px; color: #d9f078; }
.place-copy { padding: 20px 0; animation: rise-in .65s .12s both; }.eyebrow { margin: 0 0 13px; color: #176b55; font-size: 10px; letter-spacing: 1.8px; font-weight: 700; }
h1 { margin: 0; color: #18312e; font: 600 clamp(38px, 5vw, 61px)/1.1 'Manrope', sans-serif; letter-spacing: -2px; }h1 span { color: #87ac4f; }
.place-description { margin: 20px 0 32px; color: #71817b; font-size: 14px; line-height: 1.8; }
.place-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; padding: 19px 0; border-top: 1px solid #e4eae2; border-bottom: 1px solid #e4eae2; }
.place-meta div { display: grid; gap: 7px; }.place-meta span { color: #86938d; font-size: 9px; letter-spacing: 1px; font-weight: 700; }.place-meta strong { color: #294a40; font: 600 15px 'Manrope', sans-serif; }.place-meta small { color: #8a9690; font: 400 10px 'DM Sans', sans-serif; }
.action-link { display: inline-flex; gap: 22px; align-items: center; margin-top: 25px; padding: 13px 18px; border-radius: 999px; color: white; background: #176b55; font-size: 12px; font-weight: 700; text-decoration: none; transition: transform .2s, background .2s; }.action-link:hover { background: #10523f; transform: translateY(-2px); }.action-link span { color: #d9f078; font-size: 16px; }
.small-note { color: #9aa59f; font-size: 10px; }.place-status { min-height: 330px; display: grid; place-content: center; justify-items: center; gap: 10px; color: #74837c; text-align: center; }.error-state h1 { font-size: 30px; }.error-state p { font-size: 13px; }
@media (max-width: 760px) { .place-page { width: calc(100% - 36px); }.place-layout { grid-template-columns: 1fr; gap: 20px; }.place-visual { min-height: 300px; height: 58vw; }.place-copy { padding-top: 8px; } }
</style>
