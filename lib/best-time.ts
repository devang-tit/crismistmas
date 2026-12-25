const key = "elf-chase-best"
const listeners = new Set<() => void>()
let unsaved: number | null = null

function readBest() {
  try {
    const saved = Number(localStorage.getItem(key))
    return saved > 0 ? saved : unsaved
  } catch {
    return unsaved
  }
}

function saveTime(seconds: number) {
  const best = readBest()
  if (best !== null && best <= seconds) return
  unsaved = seconds
  try {
    localStorage.setItem(key, String(seconds))
  } catch {}
  for (const listener of listeners) listener()
}

function subscribeBest(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export { readBest, saveTime, subscribeBest }
