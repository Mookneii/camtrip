
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { createTrip } from '../api/trips'

const router = useRouter()

const form = reactive({
  title: '',
  startDate: '',
  endDate: '',
  budget: '',
})

const errors = reactive({
  title: '',
  startDate: '',
  endDate: '',
  budget: '',
})

const loading = ref(false)
const apiError = ref('')

function validateForm(): boolean {
  errors.title = ''
  errors.startDate = ''
  errors.endDate = ''
  errors.budget = ''

  let valid = true

  if (!form.title.trim()) {
    errors.title = 'Trip title is required.'
    valid = false
  }

  if (!form.startDate) {
    errors.startDate = 'Start date is required.'
    valid = false
  }

  if (!form.endDate) {
    errors.endDate = 'End date is required.'
    valid = false
  }

  if (form.startDate && form.endDate && form.endDate < form.startDate) {
    errors.endDate = 'End date must be after or equal to start date.'
    valid = false
  }

  const budget = Number(form.budget)

  if (!form.budget.trim() || !Number.isFinite(budget) || budget <= 0) {
    errors.budget = 'Budget must be greater than zero.'
    valid = false
  }

  return valid
}

async function submitForm() {
  apiError.value = ''

  if (!validateForm()) {
    return
  }

  loading.value = true

  try {
    await createTrip({
      title: form.title.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      budget: Number(form.budget),
    })

    await router.push('/trips')
  } catch (err) {
    apiError.value =
      err instanceof Error ? err.message : 'Could not create trip.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="form-container">
    <RouterLink to="/trips">← Back to My Trips</RouterLink>

    <h1>Create a New Trip</h1>
    <p>Enter your trip details and set your travel budget.</p>

    <form @submit.prevent="submitForm">
      <div class="field">
        <label for="title">Trip title</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          placeholder="e.g. Kampot Weekend Trip"
        />
        <small v-if="errors.title" class="error">
          {{ errors.title }}
        </small>
      </div>

      <div class="field">
        <label for="startDate">Start date</label>
        <input
          id="startDate"
          v-model="form.startDate"
          type="date"
        />
        <small v-if="errors.startDate" class="error">
          {{ errors.startDate }}
        </small>
      </div>

      <div class="field">
        <label for="endDate">End date</label>
        <input
          id="endDate"
          v-model="form.endDate"
          type="date"
        />
        <small v-if="errors.endDate" class="error">
          {{ errors.endDate }}
        </small>
      </div>

      <div class="field">
        <label for="budget">Budget (USD)</label>
        <input
          id="budget"
          v-model="form.budget"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="e.g. 150"
        />
        <small v-if="errors.budget" class="error">
          {{ errors.budget }}
        </small>
      </div>

      <p v-if="apiError" class="error">
        {{ apiError }}
      </p>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Creating...' : 'Create Trip' }}
      </button>
    </form>
  </main>
</template>

<style scoped>
.form-container { width: min(660px, calc(100% - 40px)); margin: 55px auto 80px; padding: clamp(25px, 5vw, 50px); border: 1px solid #e6ebe3; border-radius: 14px; background: white; box-shadow: 0 18px 55px rgba(24,49,46,.055); animation: rise-in .55s both; }
.form-container > a { color: #71817b; font-size: 12px; text-decoration: none; }
.form-container > a:hover { color: #176b55; }
h1 { margin: 29px 0 7px; color: #18312e; font: 600 clamp(30px, 5vw, 42px)/1.15 'Manrope', sans-serif; letter-spacing: -1.6px; }
.form-container > p { margin: 0 0 29px; color: #7b8982; font-size: 13px; }
form { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
.field { display: flex; flex-direction: column; gap: 8px; margin-bottom: 17px; color: #38534b; font-size: 12px; font-weight: 600; }
.field:first-child { grid-column: 1 / -1; }
input { height: 46px; padding: 0 12px; border: 1px solid #e0e7df; border-radius: 7px; outline: 0; background: #fdfefb; color: #18312e; font-size: 13px; transition: border .2s, box-shadow .2s; }
input:focus { border-color: #6ca58d; box-shadow: 0 0 0 3px rgba(23,107,85,.1); }
.error { color: #ad3d36; font-size: 11px; }
form > p.error { grid-column: 1 / -1; }
form > button { grid-column: 1 / -1; display: flex; justify-content: center; gap: 9px; margin-top: 4px; padding: 14px 20px; border: 0; border-radius: 7px; background: #176b55; color: white; font-size: 13px; font-weight: 700; cursor: pointer; transition: transform .2s, background .2s; }
form > button:hover { background: #10523f; transform: translateY(-2px); }
form > button:disabled { cursor: wait; opacity: .6; transform: none; }
@media (max-width: 520px) { form { grid-template-columns: 1fr; }.field:first-child { grid-column: auto; } }
</style>
