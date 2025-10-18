<template>
  <div id="app">
    <LandingPage v-if="showLanding" @start="showLanding = false" />
    <VoiceRecorder v-else @back="showLanding = true" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import LandingPage from './components/LandingPage.vue'
import VoiceRecorder from './components/voiceRecorder.vue'

const showLanding = ref(true)

// Check URL hash to determine which view to show
onMounted(() => {
  if (window.location.hash === '#recorder') {
    showLanding.value = false
  }
  
  // Listen for hash changes
  window.addEventListener('hashchange', () => {
    showLanding.value = window.location.hash !== '#recorder'
  })
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
}
</style>
