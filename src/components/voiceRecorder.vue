<template>
  <div class="app-container">
    <div class="voice-recorder">
      <button @click="goBack" class="back-button">
        <span>←</span> Back to Home
      </button>
      
      <div class="header">
        <h1 class="app-title">
          <img src="/scitalk-logo.svg" alt="SciTalk Logo" class="icon">
          SciTalk
        </h1>
        <p class="subtitle">AI-Powered Voice to Text for Science</p>
      </div>

      <!-- Browser Compatibility Notice -->
      <transition name="fade">
        <div v-if="showBrowserInfo" class="browser-info card">
          <div class="card-header">
            <span class="icon-badge">ℹ️</span>
            <h3>Browser Notice</h3>
            <button @click="showBrowserInfo = false" class="close-btn" title="Close">×</button>
          </div>
          <p class="info-text">
            Live transcription is not available in Firefox due to privacy protections. 
            For live transcription, please use <strong>Chrome, Edge, or Safari</strong>. 
            However, you can still record and get high-quality transcriptions after stopping the recording!
          </p>
        </div>
      </transition>

      <div class="controls">
        <button 
          @click="handleStartRecording" 
          :disabled="isRecording" 
          class="btn btn-record"
        >
          <span class="btn-icon">{{ isRecording ? '⏺' : '▶' }}</span>
          {{ isRecording ? 'Recording...' : 'Start Recording' }}
        </button>
        <button 
          @click="handleStopRecording" 
          :disabled="!isRecording" 
          class="btn btn-stop"
        >
          <span class="btn-icon">⏹</span>
          Stop Recording
        </button>
        <button 
          v-if="audioBlob" 
          @click="downloadRecording" 
          class="btn btn-download"
        >
          <span class="btn-icon">⬇</span>
          Download
        </button>
      </div>

      <!-- Recording status with wave animation -->
      <div v-if="isRecording" class="recording-status">
        <div class="wave-container">
          <div class="wave"></div>
          <div class="wave"></div>
          <div class="wave"></div>
        </div>
        <span class="status-text">🔴 Recording in progress...</span>
      </div>

      <!-- Interim/Live transcription -->
      <transition name="fade">
        <div v-if="interimTranscript" class="interim-transcription card">
          <div class="card-header">
            <span class="icon-badge">💬</span>
            <h3>Live Transcription</h3>
          </div>
          <p class="interim-text">{{ interimTranscript }}</p>
        </div>
      </transition>

      <!-- Final transcription -->
      <transition name="slide-up">
        <div v-if="transcribedText" class="transcription card">
          <div class="card-header">
            <span class="icon-badge">✓</span>
            <h3>Final Transcription</h3>
            <span class="confidence-badge">{{ (confidence * 100).toFixed(0) }}% confident</span>
          </div>
          
          <div v-if="!isEditingTranscription" class="transcription-content">
            <p class="transcription-text">{{ editedTranscription || transcribedText }}</p>
          </div>
          <div v-else class="transcription-edit">
            <textarea 
              v-model="editedTranscription" 
              class="edit-textarea"
              rows="8"
              placeholder="Edit your transcription..."
            ></textarea>
          </div>

          <div class="transcription-actions">
            <template v-if="!isEditingTranscription">
              <button @click="startEditingTranscription" class="action-btn edit-btn" title="Edit transcription">
                <span>✏️ Edit</span>
              </button>
              <button @click="copyToClipboard(editedTranscription || transcribedText)" class="action-btn copy-btn" title="Copy to clipboard">
                <span>{{ copied ? '✓ Copied!' : '📋 Copy' }}</span>
              </button>
              <button @click="downloadTranscription" class="action-btn download-btn" title="Download transcription">
                <span>⬇️ Download</span>
              </button>
            </template>
            <template v-else>
              <button @click="saveEditedTranscription" class="action-btn save-btn" title="Save changes">
                <span>✓ Save</span>
              </button>
              <button @click="cancelEditingTranscription" class="action-btn cancel-btn" title="Cancel">
                <span>✕ Cancel</span>
              </button>
            </template>
          </div>
        </div>
      </transition>

      <!-- Detected command -->
      <transition name="slide-up">
        <div v-if="detectedCommand" class="command card">
          <div class="card-header">
            <span class="icon-badge">🤖</span>
            <h3>AI Analysis</h3>
            <span class="command-badge">{{ detectedCommand }}</span>
          </div>
          <div class="ai-response" v-html="processedResponse"></div>
          
          <div class="transcription-actions">
            <button @click="copyToClipboard(stripHtml(processedResponse))" class="action-btn copy-btn" title="Copy to clipboard">
              <span>{{ copiedAI ? '✓ Copied!' : '📋 Copy' }}</span>
            </button>
            <button @click="downloadAIAnalysis" class="action-btn download-btn" title="Download AI analysis">
              <span>⬇️ Download</span>
            </button>
          </div>
        </div>
      </transition>

      <!-- Error message -->
      <transition name="shake">
        <div v-if="error" class="error-message card">
          <div class="card-header">
            <span class="icon-badge">⚠</span>
            <h3>Error</h3>
          </div>
          <p>{{ error }}</p>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useVoiceRecorder } from '../composables/useVoiceRecorder'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const { isRecording, startRecording, stopRecording } = useVoiceRecorder()

const transcribedText = ref('')
const confidence = ref(0)
const detectedCommand = ref('')
const processedResponse = ref('')
const error = ref('')
const audioBlob = ref<Blob | null>(null)
const interimTranscript = ref('')
const copied = ref(false)
const copiedAI = ref(false)
const showBrowserInfo = ref(false)
const isEditingTranscription = ref(false)
const editedTranscription = ref('')

// Web Speech API for live transcription
let recognition: any = null
let transcriptionInterval: number | null = null

// Check browser support on mount
onMounted(() => {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    showBrowserInfo.value = true
    // Auto-hide after 8 seconds
    setTimeout(() => {
      showBrowserInfo.value = false
    }, 8000)
  }
})

const goBack = () => {
  window.location.hash = ''
}

const handleStartRecording = async () => {
  error.value = ''
  transcribedText.value = ''
  confidence.value = 0
  detectedCommand.value = ''
  processedResponse.value = ''
  audioBlob.value = null
  interimTranscript.value = ''
  
  try {
    await startRecording()
    
    // Initialize Web Speech API for live transcription
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'en-US'

      recognition.onresult = (event: any) => {
        let finalTranscript = ''
        let interimText = ''
        
        for (let i = 0; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' '
          } else {
            interimText += transcript
          }
        }
        
        // Show accumulated final + current interim
        interimTranscript.value = finalTranscript + interimText
      }

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        // Don't show error to user, fall back to simulated transcription
        if (!transcriptionInterval) {
          transcriptionInterval = window.setInterval(() => {
            if (isRecording.value) {
              interimTranscript.value += '... '
            }
          }, 1000)
        }
      }

      recognition.start()
    } else {
      // Fallback: Show helpful message for browsers without Speech API (like Firefox)
      interimTranscript.value = '🎤 Recording audio... Live transcription requires Chrome/Edge/Safari. Full transcription will be available after you stop recording.'
      
      // Show periodic feedback that recording is active
      let dots = 0
      transcriptionInterval = window.setInterval(() => {
        if (isRecording.value) {
          dots = (dots + 1) % 4
          const dotString = '.'.repeat(dots)
          interimTranscript.value = `🎤 Recording audio${dotString} Live transcription requires Chrome/Edge/Safari. Full transcription will be available after you stop recording.`
        }
      }, 500)
    }
  } catch (e: any) {
    error.value = `Error starting recording: ${e.message}`
  }
}

const handleStopRecording = async () => {
  // Stop Web Speech API recognition
  if (recognition) {
    recognition.stop()
    recognition = null
  }
  
  // Clear the live transcription interval
  if (transcriptionInterval) {
    clearInterval(transcriptionInterval)
    transcriptionInterval = null
  }

  try {
    const blob = await stopRecording()
    audioBlob.value = blob

    // Upload audio for transcription
    const formData = new FormData()
    formData.append('file', blob, 'audio.webm')

    const { data: transcribeData } = await axios.post(`${API_BASE}/api/transcribe`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })

    // Clear interim now that we have final
    interimTranscript.value = ''
    transcribedText.value = transcribeData.text
    confidence.value = transcribeData.confidence

    // Process voice command with agno agent backend
    const { data: commandData } = await axios.post(`${API_BASE}/api/process-command`, {
      text: transcribeData.text,
    })

    detectedCommand.value = commandData.detected_command
    processedResponse.value = commandData.processed_text
  } catch (e: any) {
    error.value = `Error processing audio: ${e.response?.data?.detail || e.message}`
    interimTranscript.value = ''
  }
}

const downloadRecording = () => {
  if (!audioBlob.value) return

  const url = URL.createObjectURL(audioBlob.value)
  const a = document.createElement('a')
  a.href = url
  a.download = `recording-${Date.now()}.webm`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    // Determine which copy button was clicked based on text content
    if (text === transcribedText.value) {
      copied.value = true
      setTimeout(() => { copied.value = false }, 2000)
    } else {
      copiedAI.value = true
      setTimeout(() => { copiedAI.value = false }, 2000)
    }
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}

const stripHtml = (html: string) => {
  const tmp = document.createElement('div')
  tmp.innerHTML = html
  return tmp.textContent || tmp.innerText || ''
}

const startEditingTranscription = () => {
  editedTranscription.value = editedTranscription.value || transcribedText.value
  isEditingTranscription.value = true
}

const saveEditedTranscription = () => {
  isEditingTranscription.value = false
}

const cancelEditingTranscription = () => {
  editedTranscription.value = transcribedText.value
  isEditingTranscription.value = false
}

const downloadTranscription = () => {
  const textToDownload = editedTranscription.value || transcribedText.value
  
  // Create content with metadata
  const content = `SciTalk Transcription
Generated: ${new Date().toLocaleString()}
Confidence: ${(confidence.value * 100).toFixed(0)}%
${detectedCommand.value ? `Command Detected: ${detectedCommand.value}\n` : ''}
${'='.repeat(60)}

${textToDownload}

${detectedCommand.value && processedResponse.value ? `\n${'='.repeat(60)}\nAI Analysis:\n${stripHtml(processedResponse.value)}` : ''}
`

  // Create blob and download
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `scitalk-transcription-${Date.now()}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const downloadAIAnalysis = () => {
  const content = `SciTalk AI Analysis
Generated: ${new Date().toLocaleString()}
Command Detected: ${detectedCommand.value}
${'='.repeat(60)}

Original Transcription:
${editedTranscription.value || transcribedText.value}

${'='.repeat(60)}

AI Analysis:
${stripHtml(processedResponse.value)}
`

  // Create blob and download
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `scitalk-ai-analysis-${Date.now()}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
  overflow: hidden;
}

.app-container::before {
  content: '';
  position: absolute;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  top: -250px;
  right: -250px;
  border-radius: 50%;
  animation: float-bg 20s ease-in-out infinite;
}

.app-container::after {
  content: '';
  position: absolute;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%);
  bottom: -200px;
  left: -200px;
  border-radius: 50%;
  animation: float-bg 15s ease-in-out infinite reverse;
}

@keyframes float-bg {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(50px, 50px) scale(1.1);
  }
}

.voice-recorder {
  max-width: 700px;
  margin: 0 auto;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 1;
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.back-button {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  padding: 0.5rem 1rem;
  background: rgba(102, 126, 234, 0.1);
  border: 1px solid rgba(102, 126, 234, 0.3);
  border-radius: 8px;
  color: #667eea;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.back-button:hover {
  background: rgba(102, 126, 234, 0.2);
  transform: translateX(-4px);
}

.back-button span {
  font-size: 1.2rem;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #f0f0f0;
}

.app-title {
  font-size: 3rem;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  letter-spacing: -1px;
}

.app-title .icon {
  width: 3rem;
  height: 3rem;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
  transition: transform 0.3s ease;
}

.app-title:hover .icon {
  transform: rotate(5deg) scale(1.05);
}

.subtitle {
  color: #666;
  font-size: 1rem;
  margin: 0.5rem 0 0 0;
  font-weight: 400;
}

.controls {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.btn:active::before {
  width: 300px;
  height: 300px;
}

.btn-icon {
  font-size: 1.2rem;
}

.btn-record {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-record:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.btn-record:disabled {
  background: linear-gradient(135deg, #a5b4fc 0%, #c4b5fd 100%);
  cursor: not-allowed;
  transform: none;
}

.btn-stop {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.btn-stop:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 87, 108, 0.4);
}

.btn-stop:disabled {
  background: linear-gradient(135deg, #fecaca 0%, #fca5a5 100%);
  cursor: not-allowed;
  transform: none;
}

.btn-download {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.btn-download:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
}

.recording-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #fff5f5 0%, #ffe4e6 100%);
  border-radius: 12px;
  border: 2px solid #fecaca;
  animation: pulse-border 2s ease-in-out infinite;
}

@keyframes pulse-border {
  0%, 100% {
    border-color: #fecaca;
  }
  50% {
    border-color: #f87171;
  }
}

.wave-container {
  display: flex;
  gap: 4px;
  align-items: center;
}

.wave {
  width: 4px;
  height: 20px;
  background: linear-gradient(180deg, #f87171 0%, #ef4444 100%);
  border-radius: 2px;
  animation: wave 1.2s ease-in-out infinite;
}

.wave:nth-child(2) {
  animation-delay: 0.2s;
}

.wave:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes wave {
  0%, 100% {
    height: 20px;
  }
  50% {
    height: 35px;
  }
}

.status-text {
  font-weight: 600;
  color: #dc2626;
}

.card {
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #ff6b9d 100%);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.card:hover::before {
  transform: scaleX(1);
}

.card:hover {
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
  border-color: rgba(102, 126, 234, 0.3);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.card-header h3 {
  margin: 0;
  font-size: 1.25rem;
  color: #1f2937;
  flex: 1;
}

.copy-btn {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.copy-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.copy-btn:active {
  transform: translateY(0);
}

.close-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.05);
  border: none;
  border-radius: 8px;
  font-size: 1.5rem;
  line-height: 1;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  margin-left: auto;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.1);
  color: #333;
  transform: scale(1.1);
}

.browser-info {
  background: linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%);
  border-left: 4px solid #3b82f6;
}

.info-text {
  color: #1e40af;
  margin: 0;
  line-height: 1.7;
  font-size: 0.95rem;
}

.info-text strong {
  font-weight: 700;
  color: #1e3a8a;
}

.icon-badge {
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
  transition: all 0.3s ease;
  position: relative;
}

.icon-badge::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 12px;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: -1;
}

.card:hover .icon-badge::before {
  opacity: 0.2;
}

.card:hover .icon-badge {
  transform: scale(1.1) rotate(5deg);
  box-shadow: 0 6px 16px rgba(59, 130, 246, 0.3);
}

.confidence-badge,
.command-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
}

.confidence-badge {
  background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
  color: #065f46;
}

.command-badge {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 0.75rem;
  font-weight: 700;
  border: 1px solid rgba(22, 101, 52, 0.2);
}

.interim-transcription {
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border-left: 4px solid #fbbf24;
}

.interim-text {
  font-style: italic;
  color: #92400e;
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
}

.transcription {
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border-left: 4px solid #3b82f6;
  position: relative;
}

.transcription::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at top right, rgba(59, 130, 246, 0.1), transparent);
  pointer-events: none;
}

.transcription-content {
  margin-bottom: 1rem;
}

.transcription-text {
  color: #1e40af;
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.8;
  font-weight: 500;
  position: relative;
  z-index: 1;
  letter-spacing: 0.3px;
}

.transcription-edit {
  margin-bottom: 1rem;
}

.edit-textarea {
  width: 100%;
  padding: 1rem;
  border: 2px solid #3b82f6;
  border-radius: 8px;
  font-size: 1rem;
  line-height: 1.7;
  color: #1e40af;
  background: white;
  font-family: inherit;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;
}

.edit-textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.transcription-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  padding-top: 1rem;
  border-top: 1px solid rgba(59, 130, 246, 0.2);
}

.action-btn {
  padding: 0.625rem 1.25rem;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-btn:active {
  transform: translateY(0);
}

.edit-btn {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
}

.edit-btn:hover {
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
}

.save-btn {
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
}

.save-btn:hover {
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
}

.cancel-btn {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
}

.cancel-btn:hover {
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
}

.download-btn {
  background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
  color: white;
}

.download-btn:hover {
  box-shadow: 0 4px 12px rgba(6, 182, 212, 0.4);
}

.command {
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border-left: 4px solid #22c55e;
  position: relative;
}

.command::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at top right, rgba(34, 197, 94, 0.1), transparent);
  pointer-events: none;
}

.ai-response {
  color: #166534;
  margin: 0 0 1rem 0;
  line-height: 1.8;
  position: relative;
  z-index: 1;
  font-size: 1rem;
}

.ai-response :deep(h1),
.ai-response :deep(h2),
.ai-response :deep(h3),
.ai-response :deep(h4) {
  color: #065f46;
  margin-top: 1.25rem;
  margin-bottom: 0.75rem;
  font-weight: 700;
}

.ai-response :deep(h3) {
  font-size: 1.25rem;
  border-bottom: 2px solid rgba(34, 197, 94, 0.3);
  padding-bottom: 0.5rem;
}

.ai-response :deep(p) {
  margin-bottom: 0.75rem;
  line-height: 1.8;
}

.ai-response :deep(ul), 
.ai-response :deep(ol) {
  margin: 0.75rem 0;
  padding-left: 2rem;
}

.ai-response :deep(li) {
  margin-bottom: 0.5rem;
}

.ai-response :deep(strong),
.ai-response :deep(b) {
  color: #065f46;
  font-weight: 700;
}

.ai-response :deep(code) {
  background: rgba(0, 0, 0, 0.05);
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.95em;
}

.ai-response :deep(sub) {
  font-size: 0.75em;
  vertical-align: sub;
}

.ai-response :deep(sup) {
  font-size: 0.75em;
  vertical-align: super;
}

.ai-response :deep(em),
.ai-response :deep(i) {
  font-style: italic;
  color: #047857;
}

.ai-response :deep(blockquote) {
  border-left: 3px solid #22c55e;
  padding-left: 1rem;
  margin: 1rem 0;
  font-style: italic;
  background: rgba(34, 197, 94, 0.05);
  padding: 0.75rem 1rem;
  border-radius: 4px;
}

.ai-response :deep(hr) {
  border: none;
  border-top: 1px solid rgba(34, 197, 94, 0.2);
  margin: 1.5rem 0;
}

.command .transcription-actions {
  border-top: 1px solid rgba(34, 197, 94, 0.2);
}

.error-message {
  background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
  border-left: 4px solid #ef4444;
}

.error-message p {
  color: #991b1b;
  margin: 0;
  font-weight: 500;
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active {
  animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.shake-enter-active {
  animation: shake 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes shake {
  0%, 100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-10px);
  }
  75% {
    transform: translateX(10px);
  }
}

/* Responsive design */
@media (max-width: 640px) {
  .app-container {
    padding: 1rem 0.5rem;
  }

  .voice-recorder {
    padding: 1.5rem 1rem;
    border-radius: 16px;
  }

  .app-title {
    font-size: 2rem;
  }

  .controls {
    flex-direction: column;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .card-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .transcription-actions {
    flex-direction: column;
  }

  .action-btn {
    width: 100%;
    justify-content: center;
  }

  .edit-textarea {
    font-size: 0.95rem;
    padding: 0.875rem;
  }
}
</style>

