import { rooms, type RoomId } from "./content"

type Chase = {
  phase: "free" | "playing" | "won"
  lit: RoomId[]
  latest: RoomId | null
  elf: RoomId | null
  caught: number
  visits: number
  time: number
  news: string
}

type Action =
  | { type: "press"; room: RoomId }
  | { type: "all"; on: boolean }
  | { type: "start" }
  | { type: "stop" }
  | { type: "arrive"; pick: number }
  | { type: "leave" }
  | { type: "gifts" }
  | { type: "tick"; time: number }

const catches = 5
const quiet: Chase = { phase: "free", lit: [], latest: null, elf: null, caught: 0, visits: 0, time: 0, news: "" }

function nameOf(id: RoomId) {
  return rooms.find((room) => room.id === id)!.name
}

function settle(state: Chase): Chase {
  if (state.lit.length < rooms.length || state.caught < catches) return state
  return { ...state, phase: "won", elf: null }
}

function chase(state: Chase, action: Action): Chase {
  const playing = state.phase === "playing"
  switch (action.type) {
    case "press": {
      const { room } = action
      const on = state.lit.includes(room)
      if (!playing) {
        return {
          ...state,
          phase: "free",
          lit: on ? state.lit.filter((id) => id !== room) : [...state.lit, room],
          latest: on ? null : room,
        }
      }
      if (state.elf === room) {
        return settle({ ...state, elf: null, caught: state.caught + 1, news: `Got him in ${nameOf(room)}!` })
      }
      return on ? state : settle({ ...state, lit: [...state.lit, room] })
    }
    case "all":
      return { ...quiet, lit: action.on ? rooms.map((room) => room.id) : [] }
    case "start":
      return { ...quiet, phase: "playing", news: "Light all the windows and catch the elf." }
    case "stop":
      return { ...quiet, lit: state.lit }
    case "arrive": {
      if (!playing) return state
      if (!state.lit.length) return { ...state, visits: state.visits + 1 }
      const room = state.lit[Math.floor(action.pick * state.lit.length)]
      return { ...state, elf: room, news: `The elf is in ${nameOf(room)}.` }
    }
    case "leave":
      if (!playing || !state.elf) return state
      return {
        ...state,
        lit: state.lit.filter((id) => id !== state.elf),
        elf: null,
        visits: state.visits + 1,
        news: `The elf switched off ${nameOf(state.elf)}.`,
      }
    case "gifts": {
      if (!playing) return state
      const dark = rooms.map((room) => room.id).filter((id) => !state.lit.includes(id))
      return settle({ ...state, lit: [...state.lit, ...dark.slice(0, 3)], news: "Santa lit some windows for you!" })
    }
    case "tick":
      return playing ? { ...state, time: action.time } : state
  }
}

export { catches, chase, quiet }
export type { Chase }
