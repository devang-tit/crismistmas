type Sound = "good" | "bad" | "win"

const notes: Record<Sound, number[]> = {
  good: [880, 1318.5],
  bad: [196, 147],
  win: [523.25, 659.25, 783.99, 1046.5],
}

let context: AudioContext | undefined
let muted = false
const listeners = new Set<() => void>()

function isMuted() {
  return muted
}

function setMuted(value: boolean) {
  muted = value
  for (const listener of listeners) listener()
}

function subscribeMuted(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

function playSound(sound: Sound) {
  playNotes(notes[sound], 0.08, sound === "bad" ? "triangle" : "sine")
}

function playNotes(pitches: number[], gap: number, wave: OscillatorType = "sine") {
  if (muted || typeof AudioContext === "undefined") return
  context ??= new AudioContext()
  void context.resume()
  pitches.forEach((pitch, i) => {
    const at = context!.currentTime + i * gap
    const tone = context!.createOscillator()
    const gain = context!.createGain()
    tone.type = wave
    tone.frequency.value = pitch
    gain.gain.setValueAtTime(0.12, at)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.25)
    tone.connect(gain).connect(context!.destination)
    tone.start(at)
    tone.stop(at + 0.26)
  })
}

export { isMuted, playNotes, playSound, setMuted, subscribeMuted }
export type { Sound }
