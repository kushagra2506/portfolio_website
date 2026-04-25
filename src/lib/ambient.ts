import { Howl } from 'howler'

let howl: Howl | null = null

const AMBIENCE_URL =
  // Public domain / CC-style ambience source is recommended for production.
  // This fallback is intentionally lightweight and can be replaced with a local asset later.
  'https://cdn.pixabay.com/download/audio/2022/03/15/audio_2f8a31c5ae.mp3?filename=airport-ambience-ambient-110624.mp3'

export function setAmbienceEnabled(enabled: boolean) {
  if (!howl) {
    howl = new Howl({
      src: [AMBIENCE_URL],
      loop: true,
      volume: 0.22,
      html5: true,
    })
  }

  if (enabled) {
    if (!howl.playing()) howl.play()
  } else {
    howl.pause()
  }
}

