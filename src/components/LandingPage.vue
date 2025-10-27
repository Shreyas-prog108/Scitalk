<template>
  <div class="landing-page">
    <!-- Animated Background with Particles -->
    <div class="background-animation">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
      <div class="particles">
        <div v-for="n in 50" :key="n" class="particle" :style="getParticleStyle(n)"></div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="navbar">
      <div class="nav-content">
        <div class="logo">
          <img src="/scitalk-logo.svg" alt="SciTalk Logo" class="logo-icon">
          <span class="logo-text">SciTalk</span>
        </div>
        <button @click="goToRecorder" class="nav-cta">
          <span>Launch App</span>
          <span class="arrow">→</span>
        </button>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">

          <h1 class="hero-title">
            Transform Your Voice Into
            <span class="gradient-text"> Scientific Text</span>
          </h1>
          <p class="hero-description">
            Advanced AI-powered voice transcription designed specifically for scientists and researchers. 
            Capture experiments, observations, and insights with unprecedented accuracy.
          </p>
          <div class="hero-actions">
            <button @click="goToRecorder" class="btn-hero-primary">
              <span class="btn-icon">▶</span>
              Start Recording
            </button>
            <button @click="scrollToFeatures" class="btn-hero-secondary">
              <span class="btn-icon">✨</span>
              Explore Features
            </button>
          </div>
          <div class="hero-stats">
            <div class="stat">
              <div class="stat-value">95%+</div>
              <div class="stat-label">Accuracy</div>
            </div>
            <div class="stat">
              <div class="stat-value">< 1s</div>
              <div class="stat-label">Response</div>
            </div>
            <div class="stat">
              <div class="stat-value">AI</div>
              <div class="stat-label">Powered</div>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="demo-card">
            <div class="demo-header">
              <div class="demo-dots">
                <span></span><span></span><span></span>
              </div>
              <div class="demo-title">Live Demo</div>
            </div>
            <div class="demo-content">
              <div class="waveform">
                <span v-for="n in 40" :key="n" class="wave-bar" :style="{ animationDelay: `${n * 0.05}s` }"></span>
              </div>
              <div class="demo-text">
                <div class="typing-text">"Recording experiment A-42..."</div>
              </div>
              <div class="demo-actions">
                <div class="demo-btn recording">
                  <span class="pulse-dot"></span>
                  Recording
                </div>
                <div class="demo-time">0:15</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features" ref="featuresSection">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Powerful Features for Science</h2>
          <p class="section-subtitle">Everything you need for accurate scientific voice transcription</p>
        </div>
        <div class="features-grid">
          <div class="feature-card" v-for="(feature, index) in features" :key="index">
            <div class="feature-icon-wrapper">
              <div class="feature-icon">{{ feature.icon }}</div>
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">How It Works</h2>
          <p class="section-subtitle">Simple, fast, and accurate in three steps</p>
        </div>
        <div class="timeline">
          <div class="timeline-item" v-for="(step, index) in steps" :key="index">
            <div class="timeline-dot">{{ index + 1 }}</div>
            <div class="timeline-content">
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-card">
          <h2>Ready to revolutionize your workflow?</h2>
          <p>Join researchers using AI-powered voice transcription today</p>
          <button @click="goToRecorder" class="btn-cta-large">
            Get Started for Free
            <span class="arrow">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <div class="logo">
              <img src="/scitalk-logo.svg" alt="SciTalk Logo" class="logo-icon">
              <span class="logo-text">SciTalk</span>
            </div>
            <p class="footer-tagline">AI-Powered Voice to Text for Science</p>
          </div>
          <div class="footer-links">
            <div class="footer-column">
              <h4>Product</h4>
              <a href="#features" @click.prevent="scrollToFeatures">Features</a>
              <a href="#" @click.prevent="goToRecorder">Try Now</a>
            </div>
            <div class="footer-column">
              <h4>Contact</h4>
              <a href="#">Email Us</a>
              <a href="#" target="_blank" rel="noopener">GitHub</a>
              <a href="#" target="_blank" rel="noopener">Twitter</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2025 SciTalk. Crafted with ❤️ for Science</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const featuresSection = ref<HTMLElement | null>(null)

const features = [
  {
    icon: '🎙️',
    title: 'High-Quality Recording',
    description: 'Crystal-clear audio capture with advanced noise cancellation and real-time monitoring.'
  },
  {
    icon: '🤖',
    title: 'Groq AI Transcription',
    description: 'Lightning-fast transcription powered by Groq\'s Whisper v3 with 95%+ accuracy.'
  },
  {
    icon: '⚡',
    title: 'Real-time Processing',
    description: 'See your words appear instantly as you speak with minimal latency.'
  },
  {
    icon: '🧪',
    title: 'Scientific Commands',
    description: 'Automatically detect and process scientific terminology and commands.'
  },
  {
    icon: '💾',
    title: 'Export & Archive',
    description: 'Download recordings in WebM format for documentation and analysis.'
  },
  {
    icon: '📊',
    title: 'Confidence Scoring',
    description: 'Know the reliability of your transcription with AI confidence metrics.'
  }
]

const steps = [
  {
    title: 'Start Recording',
    description: 'Click record and speak naturally. Our AI listens and captures every word.'
  },
  {
    title: 'AI Processing',
    description: 'Advanced Groq AI analyzes and transcribes your speech in real-time.'
  },
  {
    title: 'Get Results',
    description: 'Receive accurate transcription with insights and command detection.'
  }
]

const goToRecorder = () => {
  window.location.hash = 'recorder'
}

const scrollToFeatures = () => {
  featuresSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const getParticleStyle = (_n: number) => {
  const size = Math.random() * 4 + 2
  const x = Math.random() * 100
  const y = Math.random() * 100
  const duration = Math.random() * 20 + 10
  const delay = Math.random() * 5
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${x}%`,
    top: `${y}%`,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`
  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.landing-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  overflow-x: hidden;
  position: relative;
}

/* Background Animation */
.background-animation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: float-blob 20s ease-in-out infinite;
}

.blob-1 {
  width: 500px;
  height: 500px;
  background: #ff6b9d;
  top: -10%;
  left: -10%;
  animation-delay: 0s;
}

.blob-2 {
  width: 400px;
  height: 400px;
  background: #c471f5;
  bottom: -10%;
  right: -5%;
  animation-delay: 5s;
}

.blob-3 {
  width: 450px;
  height: 450px;
  background: #feca57;
  top: 50%;
  left: 50%;
  animation-delay: 10s;
}

@keyframes float-blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(50px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-50px, 50px) scale(0.9);
  }
}

/* Particles */
.particles {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}

.particle {
  position: absolute;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  animation: float-particle linear infinite;
}

@keyframes float-particle {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(-100vh) rotate(360deg);
    opacity: 0;
  }
}

/* Navigation */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo:hover {
  transform: scale(1.05);
}

.logo-icon {
  width: 2.5rem;
  height: 2.5rem;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.2));
  transition: transform 0.3s ease;
}

.logo:hover .logo-icon {
  transform: rotate(5deg) scale(1.05);
}

.logo-text {
  letter-spacing: -0.5px;
}

.nav-cta {
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.95);
  color: #667eea;
  border: none;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.nav-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  background: white;
}

.nav-cta .arrow {
  display: inline-block;
  transition: transform 0.3s ease;
}

.nav-cta:hover .arrow {
  transform: translateX(4px);
}

/* Hero Section */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8rem 2rem 2rem;
  position: relative;
  z-index: 1;
}

.container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: float-badge 3s ease-in-out infinite;
}

@keyframes float-badge {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: #4ade80;
  border-radius: 50%;
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 900;
  margin: 0 0 1.5rem 0;
  line-height: 1.1;
  letter-spacing: -1px;
}

.gradient-text {
  display: block;
  background: linear-gradient(135deg, #fff 0%, #fef3c7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
}

.hero-description {
  font-size: 1.125rem;
  line-height: 1.7;
  opacity: 0.95;
  margin: 0 0 2rem 0;
  max-width: 500px;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.btn-hero-primary,
.btn-hero-secondary {
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.btn-hero-primary {
  background: white;
  color: #667eea;
}

.btn-hero-primary::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(102, 126, 234, 0.1);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.btn-hero-primary:active::before {
  width: 300px;
  height: 300px;
}

.btn-hero-primary:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 8px 30px rgba(255, 255, 255, 0.3);
}

.btn-hero-secondary {
  background: rgba(255, 255, 255, 0.15);
  color: white;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-hero-secondary:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-3px);
}

.btn-icon {
  font-size: 1.25rem;
}

.hero-stats {
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
}

.stat {
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #fff 0%, #fef3c7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 0.875rem;
  opacity: 0.8;
  margin-top: 0.25rem;
}

/* Hero Visual - Demo Card */
.hero-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

.demo-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: float-demo 4s ease-in-out infinite;
  width: 100%;
  max-width: 450px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

@keyframes float-demo {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

.demo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(102, 126, 234, 0.1);
}

.demo-dots {
  display: flex;
  gap: 6px;
}

.demo-dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff6b9d 0%, #c471f5 100%);
}

.demo-dots span:nth-child(2) {
  background: linear-gradient(135deg, #feca57 0%, #ff9ff3 100%);
}

.demo-dots span:nth-child(3) {
  background: linear-gradient(135deg, #4ade80 0%, #3b82f6 100%);
}

.demo-title {
  font-weight: 700;
  color: #667eea;
  font-size: 1rem;
}

.demo-content {
  color: #1f2937;
}

.waveform {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
  padding: 0 1rem;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-radius: 12px;
  margin-bottom: 1rem;
  gap: 3px;
}

.wave-bar {
  flex: 1;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  animation: wave-pulse 1.5s ease-in-out infinite;
  min-width: 3px;
}

@keyframes wave-pulse {
  0%, 100% {
    height: 20%;
  }
  50% {
    height: 100%;
  }
}

.demo-text {
  margin-bottom: 1rem;
  padding: 1rem;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 8px;
}

.typing-text {
  font-style: italic;
  color: #667eea;
  font-weight: 500;
  position: relative;
  display: inline-block;
}

.typing-text::after {
  content: '|';
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

.demo-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.demo-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
  animation: pulse-recording 1.5s ease-in-out infinite;
}

@keyframes pulse-recording {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.3);
  }
}

.demo-time {
  font-weight: 700;
  color: #667eea;
  font-size: 1rem;
}

/* Features Section */
.features {
  padding: 5rem 2rem;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 1;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 1rem;
  letter-spacing: -0.5px;
}

.section-subtitle {
  font-size: 1.25rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  padding: 0 1rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.08);
  padding: 2rem;
  border-radius: 20px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #ff6b9d 100%);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s ease;
}

.feature-card:hover::before {
  transform: scaleX(1);
}

.feature-card:hover {
  transform: translateY(-10px) scale(1.02);
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 255, 255, 0.25);
}

.feature-icon-wrapper {
  margin-bottom: 1.5rem;
}

.feature-icon {
  font-size: 3.5rem;
  display: inline-block;
  animation: float-icon 3s ease-in-out infinite;
}

@keyframes float-icon {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.feature-card:hover .feature-icon {
  animation: bounce-icon 0.6s ease;
}

@keyframes bounce-icon {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

.feature-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: white;
}

.feature-description {
  opacity: 0.9;
  line-height: 1.7;
  margin: 0;
  color: rgba(255, 255, 255, 0.95);
}

/* How It Works Section */
.how-it-works {
  padding: 5rem 2rem;
  position: relative;
  z-index: 1;
}

.timeline {
  max-width: 900px;
  margin: 0 auto;
  position: relative;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.1));
  transform: translateX(-50%);
}

.timeline-item {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 4rem;
  position: relative;
}

.timeline-item:nth-child(even) {
  flex-direction: row-reverse;
}

.timeline-dot {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #fff 0%, #fef3c7 100%);
  color: #667eea;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  font-weight: 900;
  box-shadow: 0 8px 30px rgba(255, 255, 255, 0.3);
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  border: 4px solid rgba(255, 255, 255, 0.2);
  animation: pulse-timeline 3s ease-in-out infinite;
}

@keyframes pulse-timeline {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 8px 30px rgba(255, 255, 255, 0.3);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 12px 40px rgba(255, 255, 255, 0.4);
  }
}

.timeline-content {
  flex: 1;
  background: rgba(255, 255, 255, 0.08);
  padding: 2rem;
  border-radius: 16px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: all 0.3s ease;
}

.timeline-content:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.timeline-content h3 {
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
  font-weight: 700;
}

.timeline-content p {
  opacity: 0.9;
  line-height: 1.7;
  margin: 0;
}

/* CTA Section */
.cta-section {
  padding: 5rem 2rem;
  position: relative;
  z-index: 1;
}

.cta-card {
  max-width: 800px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  padding: 4rem 3rem;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg 270deg,
    rgba(255, 255, 255, 0.2) 270deg 360deg
  );
  animation: rotate-gradient 6s linear infinite;
}

@keyframes rotate-gradient {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.cta-card::after {
  content: '';
  position: absolute;
  inset: 2px;
  background: rgba(102, 126, 234, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 22px;
  z-index: -1;
}

.cta-card h2 {
  font-size: 2.5rem;
  font-weight: 900;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
  letter-spacing: -0.5px;
}

.cta-card p {
  font-size: 1.25rem;
  opacity: 0.95;
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
}

.btn-cta-large {
  padding: 1.25rem 3rem;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 50px;
  font-size: 1.25rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 8px 30px rgba(255, 255, 255, 0.3);
  position: relative;
  z-index: 1;
}

.btn-cta-large:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.4);
}

.btn-cta-large .arrow {
  font-size: 1.5rem;
  transition: transform 0.3s ease;
}

.btn-cta-large:hover .arrow {
  transform: translateX(5px);
}

/* Footer */
.footer {
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  padding: 4rem 2rem 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  z-index: 1;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 4rem;
  margin-bottom: 2rem;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-tagline {
  opacity: 0.8;
  font-size: 1rem;
  margin: 0;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-column h4 {
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: white;
}

.footer-column a {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 0.95rem;
  display: inline-block;
}

.footer-column a:hover {
  color: white;
  transform: translateX(5px);
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-bottom p {
  opacity: 0.7;
  margin: 0;
  font-size: 0.95rem;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .hero-title {
    font-size: 3rem;
  }

  .section-title {
    font-size: 2.5rem;
  }
}

@media (max-width: 768px) {
  .nav-content {
    padding: 1rem;
  }

  .logo-text {
    display: none;
  }

  .hero {
    padding: 6rem 1rem 2rem;
  }

  .hero-content {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-description {
    max-width: 100%;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-stats {
    justify-content: center;
  }

  .hero-visual {
    order: -1;
  }

  .demo-card {
    max-width: 100%;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .section-subtitle {
    font-size: 1rem;
  }

  .timeline::before {
    left: 30px;
  }

  .timeline-item,
  .timeline-item:nth-child(even) {
    flex-direction: row;
    padding-left: 80px;
  }

  .timeline-dot {
    position: absolute;
    left: 0;
    width: 50px;
    height: 50px;
    font-size: 1.5rem;
  }

  .timeline-content {
    margin-left: 0;
  }

  .cta-card {
    padding: 3rem 2rem;
  }

  .cta-card h2 {
    font-size: 2rem;
  }

  .cta-card p {
    font-size: 1.1rem;
  }

  .btn-cta-large {
    padding: 1rem 2rem;
    font-size: 1.1rem;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer-links {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-badge {
    font-size: 0.75rem;
    padding: 0.4rem 0.8rem;
  }

  .btn-hero-primary,
  .btn-hero-secondary {
    padding: 0.875rem 1.5rem;
    font-size: 1rem;
    width: 100%;
    justify-content: center;
  }

  .hero-actions {
    width: 100%;
  }

  .hero-stats {
    gap: 1rem;
  }

  .stat-value {
    font-size: 1.5rem;
  }

  .stat-label {
    font-size: 0.75rem;
  }

  .section-title {
    font-size: 1.75rem;
  }

  .feature-card {
    padding: 1.5rem;
  }

  .timeline-item,
  .timeline-item:nth-child(even) {
    padding-left: 70px;
  }

  .timeline-dot {
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
  }

  .timeline-content {
    padding: 1.5rem;
  }

  .cta-card h2 {
    font-size: 1.75rem;
  }

  .btn-cta-large {
    width: 100%;
    justify-content: center;
  }
}

</style>
