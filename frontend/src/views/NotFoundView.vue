<template>
  <main class="not-found">
    <div class="compass" aria-hidden="true"><span>✳</span></div>
    <p class="eyebrow">A SMALL DETOUR</p>
    <h1>This page wandered<br /><em>off the map.</em></h1>
    <p class="message">The link may have moved, but there are plenty of good places to go from here.</p>
    <RouterLink to="/" class="home-link">Back to CamTrip <span>→</span></RouterLink>
    <span class="coordinates">11°33' N &nbsp; 104°55' E</span>
  </main>
</template>

<style scoped>
.not-found { position: relative; min-height: 520px; overflow: hidden; display: flex; align-items: center; flex-direction: column; justify-content: center; padding: 50px 24px; text-align: center; animation: page-enter .55s both; }
.not-found::before, .not-found::after { content: ''; position: absolute; width: 390px; height: 390px; border: 1px solid #e7ece3; border-radius: 50%; z-index: -1; }.not-found::before { left: -190px; top: 50px; box-shadow: 0 0 0 35px #fbfaf6, 0 0 0 36px #edf0e9; }.not-found::after { right: -210px; bottom: -140px; box-shadow: 0 0 0 35px #fbfaf6, 0 0 0 36px #edf0e9; }
.compass { width: 64px; height: 64px; display: grid; place-items: center; border: 1px solid #dfe7dc; border-radius: 50%; color: #8bab5a; font-size: 28px; animation: slow-spin 22s linear infinite; }
.eyebrow { margin: 24px 0 13px; color: #176b55; font-size: 9px; font-weight: 700; letter-spacing: 2px; }
h1 { margin: 0; color: #18312e; font: 600 clamp(37px, 6vw, 54px)/1.1 'Manrope', sans-serif; letter-spacing: -2px; }h1 em { color: #638d67; font-weight: 400; }
.message { max-width: 380px; margin: 16px auto 22px; color: #7c8983; font-size: 13px; line-height: 1.7; }
.home-link { display: inline-flex; gap: 24px; align-items: center; padding: 13px 18px; border-radius: 99px; color: white; background: #176b55; font-size: 12px; font-weight: 700; text-decoration: none; transition: transform .2s; }.home-link:hover { transform: translateY(-2px); }.home-link span { color: #d9f078; }
.coordinates { position: absolute; bottom: 22px; color: #a3aea6; font-size: 9px; letter-spacing: 1.3px; }
</style>
