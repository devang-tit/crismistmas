import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { Games } from "@/components/games/games"
import { SnowballFight } from "@/components/games/snowball-fight"
import { newGame, step, world, type CatchState, type Kind } from "@/lib/catch-game"
import { addScore, readScores, topScores } from "@/lib/scores"

beforeEach(() => {
  localStorage.clear()
  HTMLCanvasElement.prototype.getContext = (() => null) as never
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function falling(kind: Kind, x: number): CatchState {
  return { ...newGame(), points: 20, nextIn: 9, items: [{ id: 1, kind, x, y: world.floor - 1, speed: 200, color: 0 }] }
}

test("the basket catches only what lands in it", () => {
  const catchIt = (kind: Kind, x: number) => step(falling(kind, x), 0.02, 300).state.points
  expect(catchIt("gift", 300)).toBe(30)
  expect(catchIt("star", 330)).toBe(45)
  expect(catchIt("coal", 300)).toBe(5)
  expect(catchIt("gift", 420)).toBe(20)
})

test("coal never takes the score below zero, and Santa stays on screen", () => {
  expect(step({ ...falling("coal", 300), points: 5 }, 0.02, 300).state.points).toBe(0)
  let state = newGame()
  for (let i = 0; i < 100; i++) state = step(state, 0.02, 9999).state
  expect(state.x).toBe(world.width - 40)
})

test("the board keeps each player's best and survives broken storage", () => {
  addScore({ game: "catch", name: "Asha", points: 50 })
  addScore({ game: "catch", name: "asha", points: 30 })
  addScore({ game: "catch", name: "Ben", points: 90 })
  addScore({ game: "pairs", name: "Asha", points: 200 })
  expect(topScores(readScores(), "catch").map((score) => [score.name, score.points])).toEqual([["Ben", 90], ["Asha", 50]])
  localStorage.setItem("office-games", "{oops")
  expect(readScores()).toEqual([])
})

test("a snowball round counts hits and ends after 30 seconds", () => {
  vi.useFakeTimers()
  vi.spyOn(Math, "random").mockReturnValue(0.5)
  const onFinish = vi.fn()
  render(<SnowballFight onFinish={onFinish} play={() => {}} />)
  fireEvent.click(screen.getByRole("button", { name: "Start" }))
  act(() => void vi.advanceTimersByTime(450))
  const elf = screen.getByRole("button", { name: "Target 5, elf" })
  fireEvent.click(elf)
  fireEvent.click(elf)
  expect(elf.getAttribute("aria-label")).toBe("Target 5, hit")
  act(() => void vi.advanceTimersByTime(700))
  const next = screen.getByRole("button", { name: /, elf$/ })
  fireEvent.keyDown(screen.getByRole("group", { name: "Snowball targets" }), {
    key: next.getAttribute("aria-label")!.match(/\d/)![0],
  })
  act(() => void vi.advanceTimersByTime(31_000))
  expect(onFinish.mock.calls).toEqual([[20]])
  expect(screen.getByRole("status").textContent).toContain("20 points!")
})

test("matching every pair puts the player on the board, and scores can be cleared", async () => {
  const user = userEvent.setup()
  render(<Games />)
  await user.type(screen.getByRole("textbox", { name: "Player name" }), "Cara")
  await user.click(screen.getByRole("tab", { name: "Match pairs" }))
  await user.click(await screen.findByRole("button", { name: "Start" }))

  const card = (i: number) => screen.getByRole("button", { name: new RegExp(`^Card ${i},`) })
  const places = new Map<string, number[]>()
  for (let i = 1; i <= 12; i++) {
    await user.click(card(i))
    const room = card(i).getAttribute("aria-label")!.split(", ")[1]
    places.set(room, [...(places.get(room) ?? []), i])
  }
  expect(places.size).toBe(6)
  await waitFor(() => expect(screen.queryByRole("button", { name: /^Card \d+, [A-Z][^,]*$/ })).toBeNull(), { timeout: 2000 })
  for (const pair of places.values()) for (const i of pair) await user.click(card(i))

  expect(screen.getByRole("status").textContent).toContain("points!")
  expect(readScores()).toMatchObject([{ game: "pairs", name: "Cara" }])
  expect(screen.getByRole("listitem").textContent).toContain("Cara")

  await user.click(screen.getByRole("button", { name: "Clear all scores" }))
  await user.click(await screen.findByRole("button", { name: "Remove scores" }))
  await waitFor(() => expect(readScores()).toEqual([]))
})
