type Kind = "gift" | "star" | "coal"
type Falling = { id: number; kind: Kind; x: number; y: number; speed: number; color: number }
type CatchState = { x: number; points: number; left: number; nextIn: number; nextId: number; items: Falling[] }

const world = { width: 600, height: 420, seconds: 30, reach: 50, floor: 368 }
const worth: Record<Kind, number> = { gift: 10, star: 25, coal: -15 }

function newGame(): CatchState {
  return { x: world.width / 2, points: 0, left: world.seconds, nextIn: 0.2, nextId: 0, items: [] }
}

function step(state: CatchState, seconds: number, target: number, random: () => number = Math.random) {
  const travel = 1100 * seconds
  const goal = Math.min(world.width - 40, Math.max(40, target))
  const x = state.x + Math.max(-travel, Math.min(travel, goal - state.x))
  const left = Math.max(0, state.left - seconds)
  const pace = 1 - left / world.seconds

  let { points, nextIn, nextId } = state
  const caught: Kind[] = []
  const items: Falling[] = []
  for (const item of state.items) {
    const y = item.y + item.speed * seconds
    const crossed = item.y < world.floor && y >= world.floor
    if (crossed && Math.abs(item.x - x) <= world.reach) {
      caught.push(item.kind)
      points = Math.max(0, points + worth[item.kind])
    } else if (y < world.height + 30) {
      items.push({ ...item, y })
    }
  }

  nextIn -= seconds
  if (nextIn <= 0) {
    const roll = random()
    items.push({
      id: nextId,
      kind: roll < 0.1 ? "star" : roll < 0.33 ? "coal" : "gift",
      x: 35 + random() * (world.width - 70),
      y: -30,
      speed: 150 + pace * 170 + random() * 60,
      color: nextId % 3,
    })
    nextId++
    nextIn = 0.75 - pace * 0.4
  }
  return { state: { x, points, left, nextIn, nextId, items }, caught }
}

export { newGame, step, world }
export type { CatchState, Kind }
