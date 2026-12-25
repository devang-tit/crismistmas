type GameId = "catch" | "snowballs" | "pairs" | "stack" | "lights" | "quiz" | "race"
type Score = { game: GameId; name: string; points: number }

const key = "office-games"
const none: Score[] = []
const listeners = new Set<() => void>()
let cache: { raw: string | null; scores: Score[] } = { raw: null, scores: none }
let unsaved: string | null = null

function readRaw() {
  try {
    return localStorage.getItem(key) ?? unsaved
  } catch {
    return unsaved
  }
}

function isScore(value: unknown): value is Score {
  const score = value as Score | null
  return typeof score?.name === "string" && typeof score.points === "number" && typeof score.game === "string"
}

function readScores() {
  const raw = readRaw()
  if (raw === cache.raw) return cache.scores
  let scores = none
  try {
    const parsed: unknown = JSON.parse(raw ?? "[]")
    if (Array.isArray(parsed)) scores = parsed.filter(isScore)
  } catch {}
  cache = { raw, scores }
  return scores
}

function write(scores: Score[]) {
  const raw = JSON.stringify(scores)
  try {
    localStorage.setItem(key, raw)
    unsaved = null
  } catch {
    unsaved = raw
  }
  for (const listener of listeners) listener()
}

function addScore(score: Score) {
  const same = (item: Score) => item.game === score.game && item.name.toLowerCase() === score.name.toLowerCase()
  const old = readScores().find(same)
  if (old && old.points >= score.points) return
  write([...readScores().filter((item) => !same(item)), score])
}

function clearScores() {
  write([])
}

function topScores(scores: Score[], game: GameId) {
  return scores
    .filter((score) => score.game === game)
    .sort((a, b) => b.points - a.points)
    .slice(0, 5)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

const noScores = () => none

export { addScore, clearScores, noScores, readScores, subscribe, topScores }
export type { GameId, Score }
