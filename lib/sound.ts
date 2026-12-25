type Sound = "good" | "bad" | "win"

const notes: Record<Sound, number[]> = {
  good: [880, 1318.5],
  bad: [196, 147],
  win: [523.25, 659.25, 783.99, 1046.5],
}

let context: AudioContext | undefined

function playSound(sound: Sound) {
  if (typeof AudioContext === "undefined") return
  context ??= new AudioContext()
  void context.resume()
  notes[sound].forEach((pitch, i) => {
    const at = context!.currentTime + i * 0.08
    const tone = context!.createOscillator()
    const gain = context!.createGain()
    tone.type = sound === "bad" ? "triangle" : "sine"
    tone.frequency.value = pitch
    gain.gain.setValueAtTime(0.12, at)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.25)
    tone.connect(gain).connect(context!.destination)
    tone.start(at)
    tone.stop(at + 0.26)
  })
}

export { playSound }
export type { Sound }
