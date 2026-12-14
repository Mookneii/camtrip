<script setup lang="ts">
import type { Destination } from '../types'

withDefaults(defineProps<{
  destination: Destination
  index?: number
}>(), { index: 1 })

const emit = defineEmits<{
  (e: 'select', id: number): void
}>()
</script>

<template>
  <article class="destination-card">
    <button class="card-image" type="button" :aria-label="`View ${destination.name}`" @click="emit('select', destination.id)">
      <img :src="destination.imageUrl" :alt="destination.name" loading="lazy" />
      <span class="image-index">{{ String(index).padStart(2, '0') }}</span>
      <span class="image-arrow" aria-hidden="true">↗</span>
    </button>
    <div class="card-body">
      <div class="location-line"><span class="location-pin" aria-hidden="true">⌖</span>{{ destination.province }}<span class="location-rule"></span></div>
      <h3>{{ destination.name }}</h3>
      <p class="description">{{ destination.description }}</p>
      <div class="card-bottom">
        <span class="cost-label">A day from <strong>${{ destination.estimatedCost }}</strong></span>
        <button class="details-button" type="button" @click="emit('select', destination.id)">Explore <span aria-hidden="true">→</span></button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.destination-card { overflow: hidden; border: 1px solid #e7ebe3; border-radius: 12px; background: white; transition: transform .22s ease, box-shadow .22s ease; }
.destination-card:hover { transform: translateY(-4px); box-shadow: 0 14px 35px rgba(24, 49, 46, .09); }
.card-image { display: block; width: 100%; height: 220px; position: relative; padding: 0; overflow: hidden; border: 0; background: #e7ebe3; cursor: pointer; text-align: left; }
.card-image::after { content: ''; position: absolute; inset: 40% 0 0; background: linear-gradient(transparent, rgba(14, 36, 32, .28)); pointer-events: none; }
.card-image img { width: 100%; height: 100%; display: block; object-fit: cover; transition: transform .45s ease; }
.destination-card:hover .card-image img { transform: scale(1.04); }
.image-index, .image-arrow { position: absolute; z-index: 1; top: 13px; color: white; }
.image-index { left: 14px; font: 600 11px 'Manrope', sans-serif; letter-spacing: 1px; text-shadow: 0 1px 5px rgba(0,0,0,.3); }
.image-arrow { right: 12px; width: 32px; height: 32px; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.55); border-radius: 50%; font-size: 16px; }
.card-body { padding: 17px 18px 15px; }
.location-line { display: flex; align-items: center; gap: 7px; color: #76857e; font-size: 10px; letter-spacing: .7px; text-transform: uppercase; }
.location-pin { color: #27765e; font-size: 16px; }
.location-rule { height: 1px; flex: 1; margin-left: 5px; background: #edf0ea; }
h3 { margin: 10px 0 6px; color: #1c3832; font: 700 20px 'Manrope', sans-serif; letter-spacing: -.6px; }
.description { min-height: 40px; margin: 0; color: #77847e; font-size: 12px; line-height: 1.65; }
.card-bottom { display: flex; align-items: center; justify-content: space-between; margin-top: 17px; padding-top: 13px; border-top: 1px solid #edf0ea; }
.cost-label { color: #84918b; font-size: 10px; }
.cost-label strong { margin-left: 3px; color: #25483e; font-size: 13px; }
.details-button { padding: 0; border: 0; background: transparent; color: #176b55; font-size: 11px; font-weight: 700; cursor: pointer; }
.details-button span { margin-left: 7px; font-size: 16px; vertical-align: -1px; }
@media (max-width: 560px) { .card-image { height: 230px; } }
</style>
