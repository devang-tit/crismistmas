const E = 659.25, G = 783.99, C = 523.25, D = 587.33, F = 698.46

const chorus: [number, number][] = [
  [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2],
  [E, 1], [G, 1], [C, 1.5], [D, 0.5], [E, 4],
  [F, 1], [F, 1], [F, 1.5], [F, 0.5], [F, 1], [E, 1], [E, 1], [E, 0.5], [E, 0.5],
  [E, 1], [D, 1], [D, 1], [E, 1], [D, 2], [G, 2],
  [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2],
  [E, 1], [G, 1], [C, 1.5], [D, 0.5], [E, 4],
  [F, 1], [F, 1], [F, 1.5], [F, 0.5], [F, 1], [E, 1], [E, 1], [E, 0.5], [E, 0.5],
  [G, 1], [G, 1], [F, 1], [D, 1], [C, 4],
]

const beat = 0.3

function bell(context: AudioContext, out: AudioNode, pitch: number, at: number) {
  for (const [ratio, level] of [[1, 0.5], [2, 0.2], [3.01, 0.08]]) {
    const tone = context.createOscillator()
    const gain = context.createGain()
    tone.frequency.value = pitch * ratio
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(level, at + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.9)
    tone.connect(gain).connect(out)
    tone.start(at)
    tone.stop(at + 1)
  }
}

function playJingle() {
  const context = new AudioContext()
  const out = context.createGain()
  out.gain.value = 0.25
  out.connect(context.destination)
  let timer: ReturnType<typeof setTimeout>

  function verse(start: number) {
    let at = start
    for (const [pitch, length] of chorus) {
      bell(context, out, pitch, at)
      at += length * beat
    }
    const next = at + beat * 4
    timer = setTimeout(() => verse(next), (next - context.currentTime - 0.5) * 1000)
  }
  verse(context.currentTime + 0.1)

  return () => {
    clearTimeout(timer)
    void context.close()
  }
}

export { playJingle }
