type Pair = { giver: string; receiver: string }

function readNames(text: string) {
  return text
    .split(/[\n,]/)
    .map((name) => name.trim().replace(/\s+/g, " "))
    .filter(Boolean)
}

function findProblem(names: string[]) {
  if (names.length < 3) return "Add at least 3 names."
  const seen = new Set<string>()
  for (const name of names) {
    const key = name.toLowerCase()
    if (seen.has(key)) return `${name} is on the list twice. Add a surname or initial.`
    seen.add(key)
  }
  return null
}

function shuffle<T>(items: readonly T[], random: () => number = Math.random) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// Everyone gives to the next person in one shuffled circle, so nobody can draw themselves.
function drawPairs(names: string[], random?: () => number): Pair[] {
  const circle = shuffle(names, random)
  const receivers = new Map(circle.map((name, i) => [name, circle[(i + 1) % circle.length]]))
  return names.map((giver) => ({ giver, receiver: receivers.get(giver)! }))
}

export { drawPairs, findProblem, readNames, shuffle }
export type { Pair }
