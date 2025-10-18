import { ref } from 'vue'

export function useVoiceRecorder() {
  const mediaRecorder = ref<MediaRecorder | null>(null)
  const audioChunks = ref<Blob[]>([])
  const isRecording = ref(false)

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    mediaRecorder.value = new MediaRecorder(stream, { mimeType: 'audio/webm' })
    audioChunks.value = []

    mediaRecorder.value.ondataavailable = (e) => audioChunks.value.push(e.data)
    mediaRecorder.value.start()
    isRecording.value = true
  }

  const stopRecording = () => {
    return new Promise<Blob>((resolve) => {
      mediaRecorder.value!.onstop = () => {
        const audioBlob = new Blob(audioChunks.value, { type: 'audio/webm' })
        isRecording.value = false
        resolve(audioBlob)
      }
      mediaRecorder.value!.stop()
    })
  }

  return { isRecording, startRecording, stopRecording }
}
