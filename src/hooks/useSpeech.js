import { useState, useCallback } from 'react'

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false)
  const isSupported = 'speechSynthesis' in window

  const speak = useCallback((text, options = {}) => {
    if (!isSupported) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = options.lang || 'en-US'
    utterance.rate = options.rate || 0.9
    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }, [isSupported])

  return { speak, speaking, isSupported }
}
