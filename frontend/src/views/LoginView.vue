<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ApiError } from '../api/http'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const mode = ref<'login' | 'register'>('login')
const name = ref('')
const email = ref('')
const password = ref('')
const busy = ref(false)
const error = ref('')
onMounted(() => { if (route.query.mode === 'register') mode.value = 'register' })

async function submit() {
  error.value = ''
  busy.value = true
  try {
    if (mode.value === 'register') await auth.register(name.value, email.value, password.value)
    else await auth.login(email.value, password.value)
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/trips'
    await router.replace(redirect)
  } catch (cause) {
    error.value = cause instanceof ApiError ? cause.message : 'We could not connect. Please try again.'
  } finally { busy.value = false }
}
</script>

<template>
  <main class="auth-page">
    <aside class="auth-visual">
      <div class="visual-photo"></div>
      <div class="visual-content">
        <p class="visual-kicker"><span></span> THE JOURNEY IS YOURS</p>
        <h1>Collect<br />moments,<br /><em>not just miles.</em></h1>
        <p>Keep your Cambodia plans in one place and make room for the unexpected.</p>
        <span class="visual-caption">ANGKOR WAT · SIEM REAP</span>
      </div>
    </aside>
    <section class="auth-panel">
      <div class="auth-card">
        <RouterLink class="back-link" to="/">← Back to exploring</RouterLink>
        <p class="auth-overline">YOUR CAMTRIP ACCOUNT</p>
        <h2>{{ mode === 'login' ? 'Welcome back.' : 'Start your journey.' }}</h2>
        <p class="auth-subtitle">{{ mode === 'login' ? 'Sign in to pick up where you left off.' : 'Create an account to start planning.' }}</p>
        <div class="mode-tabs" role="tablist" aria-label="Account action">
          <button :class="{ active: mode === 'login' }" role="tab" :aria-selected="mode === 'login'" @click="mode = 'login'; error = ''">Sign in</button>
          <button :class="{ active: mode === 'register' }" role="tab" :aria-selected="mode === 'register'" @click="mode = 'register'; error = ''">Create account</button>
        </div>
        <form @submit.prevent="submit">
          <label v-if="mode === 'register'" class="field">Your name<input v-model="name" autocomplete="name" required minlength="2" maxlength="80" placeholder="e.g. Sopheak" /></label>
          <label class="field">Email address<input v-model="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com" /></label>
          <label class="field">Password<input v-model="password" type="password" :autocomplete="mode === 'login' ? 'current-password' : 'new-password'" required minlength="8" maxlength="128" placeholder="At least 8 characters" /></label>
          <p v-if="error" class="form-error" role="alert">{{ error }}</p>
          <button class="submit-button" type="submit" :disabled="busy">{{ busy ? 'One moment...' : mode === 'login' ? 'Sign in' : 'Create my account' }} <span>→</span></button>
        </form>
        <p class="auth-footnote">By continuing, you agree to travel thoughtfully and leave places better than you found them.</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.auth-page { min-height: min(760px, calc(100vh - 78px)); display: grid; grid-template-columns: .92fr 1.08fr; background: #fff; animation: page-enter .55s both; }
.auth-visual { position: relative; min-height: 620px; overflow: hidden; color: white; background: #173a35; }
.visual-photo { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(9, 30, 28, .78), rgba(9,30,28,.05) 90%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/1280px-Angkor_Wat.jpg') center/cover; animation: photo-drift 18s ease-in-out infinite alternate; }
.visual-content { position: absolute; left: clamp(32px, 7vw, 100px); bottom: 58px; max-width: 440px; }
.visual-kicker { display: flex; align-items: center; gap: 9px; color: #e2f18f; font-size: 10px; letter-spacing: 1.8px; font-weight: 700; }
.visual-kicker span { width: 7px; height: 7px; border-radius: 50%; background: #d9f078; }
h1, h2 { font-family: 'Manrope', sans-serif; letter-spacing: -2px; }
h1 { margin: 22px 0 14px; font-size: clamp(45px, 5vw, 66px); line-height: 1.06; font-weight: 600; }
h1 em { font-weight: 400; }
.visual-content > p:not(.visual-kicker) { max-width: 350px; color: rgba(255,255,255,.77); font-size: 14px; line-height: 1.7; }
.visual-caption { display: block; margin-top: 40px; color: rgba(255,255,255,.6); font-size: 9px; letter-spacing: 1.5px; }
.auth-panel { display: grid; place-items: center; padding: 44px 26px; }
.auth-card { width: min(390px, 100%); animation: rise-in .6s .1s both; }
.back-link { color: #75847e; font-size: 12px; text-decoration: none; }
.back-link:hover { color: #176b55; }
.auth-overline { margin: 50px 0 12px; color: #176b55; font-size: 10px; font-weight: 700; letter-spacing: 1.7px; }
h2 { margin: 0; color: #18312e; font-size: 38px; font-weight: 600; letter-spacing: -1.5px; }
.auth-subtitle { margin: 8px 0 25px; color: #78857f; font-size: 13px; }
.mode-tabs { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid #e7ebe4; margin-bottom: 24px; }
.mode-tabs button { padding: 13px; color: #84918b; border: 0; border-bottom: 2px solid transparent; background: transparent; font-size: 12px; cursor: pointer; }
.mode-tabs button.active { color: #176b55; border-bottom-color: #176b55; font-weight: 700; }
.field { display: grid; gap: 8px; margin: 16px 0; color: #38534b; font-size: 12px; font-weight: 600; }
.field input { width: 100%; height: 47px; padding: 0 13px; color: #18312e; border: 1px solid #e0e7df; border-radius: 7px; outline: 0; background: #fdfefb; font-size: 13px; transition: border .2s, box-shadow .2s; }
.field input:focus { border-color: #6ca58d; box-shadow: 0 0 0 3px rgba(23,107,85,.1); }
.form-error { color: #ad3d36; background: #fff3f1; border-radius: 6px; padding: 10px 12px; font-size: 12px; }
.submit-button { width: 100%; margin-top: 10px; padding: 14px 17px; display: flex; justify-content: space-between; color: #fff; background: #176b55; border: 0; border-radius: 7px; font-size: 13px; font-weight: 700; cursor: pointer; transition: background .2s, transform .2s; }
.submit-button:hover { background: #10523f; transform: translateY(-2px); }
.submit-button:disabled { opacity: .65; cursor: wait; transform: none; }
.submit-button span { color: #d9f078; font-size: 17px; line-height: 14px; }
.auth-footnote { margin-top: 24px; color: #98a39d; font-size: 10px; line-height: 1.7; text-align: center; }
@media (max-width: 760px) { .auth-page { grid-template-columns: 1fr; } .auth-visual { min-height: 330px; } .visual-content { left: 26px; bottom: 25px; } h1 { font-size: 42px; margin: 10px 0; } .visual-kicker { margin: 0; } .visual-caption { display: none; } .auth-panel { padding: 38px 24px 50px; } .auth-overline { margin-top: 34px; } }
</style>
