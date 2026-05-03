import { useMemo, useRef } from 'react'

const createAudio = (relativePath, volume = 0.45) => {
  const audio = new Audio(new URL(relativePath, import.meta.url).href)
  audio.preload = 'auto'
  audio.volume = volume
  return audio
}

const playAudio = (audio) => {
  if (!audio) return

  try {
    audio.currentTime = 0
    const playback = audio.play()
    if (playback?.catch) playback.catch(() => null)
  } catch {
    // Ignore autoplay restrictions in browsers.
  }
}

export default function useUISounds() {
  const soundsRef = useRef(null)

  if (!soundsRef.current) {
    soundsRef.current = {
      hover: createAudio('../uisounds/hover.wav', 0.32),
      click: createAudio('../uisounds/click sounds.wav', 0.42),
      generate: createAudio('../uisounds/generate patch.wav', 0.5),
      complete: createAudio('../uisounds/complete gen complete.wav', 0.52),
      source: createAudio('../uisounds/viewsource.wav', 0.36),
    }
  }

  return useMemo(() => ({
    playHover: () => playAudio(soundsRef.current.hover),
    playClick: () => playAudio(soundsRef.current.click),
    playGenerate: () => playAudio(soundsRef.current.generate),
    playComplete: () => playAudio(soundsRef.current.complete),
    playSource: () => playAudio(soundsRef.current.source),
  }), [])
}