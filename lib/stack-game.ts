type Block = { x: number; width: number }
type StackState = { blocks: Block[]; moving: Block; direction: 1 | -1; points: number; over: boolean }

const field = { width: 600, height: 420, block: 32, close: 7 }

function newStack(): StackState {
  return { blocks: [{ x: 200, width: 200 }], moving: { x: 0, width: 200 }, direction: 1, points: 0, over: false }
}

function slide(state: StackState, seconds: number): StackState {
  if (state.over) return state
  const speed = 190 + state.blocks.length * 16
  const limit = field.width - state.moving.width
  let x = state.moving.x + speed * seconds * state.direction
  let direction = state.direction
  if (x >= limit) [x, direction] = [limit, -1]
  if (x <= 0) [x, direction] = [0, 1]
  return { ...state, moving: { ...state.moving, x }, direction }
}

function drop(state: StackState): { state: StackState; result: "perfect" | "ok" | "miss" } {
  const top = state.blocks[state.blocks.length - 1]
  const { moving } = state
  const perfect = Math.abs(moving.x - top.x) <= field.close
  const left = Math.max(moving.x, top.x)
  const right = Math.min(moving.x + moving.width, top.x + top.width)
  if (!perfect && right - left < 4) return { state: { ...state, over: true }, result: "miss" }

  const landed = perfect ? top : { x: left, width: right - left }
  const fromLeft = state.blocks.length % 2 === 0
  return {
    result: perfect ? "perfect" : "ok",
    state: {
      blocks: [...state.blocks, landed],
      moving: { x: fromLeft ? 0 : field.width - landed.width, width: landed.width },
      direction: fromLeft ? 1 : -1,
      points: state.points + (perfect ? 20 : 10),
      over: false,
    },
  }
}

export { drop, field, newStack, slide }
export type { StackState }
