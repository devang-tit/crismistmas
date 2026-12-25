import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { beforeAll, expect, test, vi } from "vitest"
import Home from "@/app/page"
import { Cracker } from "@/components/cracker"
import { GiftSwap } from "@/components/gift-swap"
import { Office } from "@/components/office"
import { wrapLines } from "@/lib/card"
import { crackers, rooms } from "@/lib/content"
import { catches, chase, quiet, type Chase } from "@/lib/elf-chase"
import { drawPairs, findProblem, readNames } from "@/lib/gift-swap"

const agent = createAgent()

beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = (() => null) as never
})

test("nobody draws themselves and everyone gets one gift", () => {
  for (let size = 3; size <= 12; size++) {
    const names = Array.from({ length: size }, (_, i) => `Person ${i}`)
    for (let run = 0; run < 100; run++) {
      const pairs = drawPairs(names)
      expect(pairs.map((pair) => pair.giver)).toEqual(names)
      expect(pairs.every((pair) => pair.giver !== pair.receiver)).toBe(true)
      expect(new Set(pairs.map((pair) => pair.receiver)).size).toBe(size)
    }
  }
})

test("the name list is cleaned and checked", () => {
  expect(readNames(" Asha \n\nBen,  Cara  Lee ")).toEqual(["Asha", "Ben", "Cara Lee"])
  expect(findProblem(["Asha", "Ben"])).toContain("at least 3")
  expect(findProblem(["Asha", "Ben", "asha"])).toContain("twice")
  expect(findProblem(["Asha", "Ben", "Cara"])).toBeNull()
})

test("long words on a card break instead of running off it", () => {
  const lines = wrapLines("hi abcdefghijkl yo", (line) => line.length <= 5)
  expect(lines).toEqual(["hi", "abcde", "fghij", "kl yo"])
})

test("each window tells its story and the last one lights the tree", async () => {
  const user = userEvent.setup()
  render(<Office />)
  const status = screen.getAllByRole("status")[0]
  for (const [i, room] of rooms.entries()) {
    const button = screen.getByRole("button", { name: room.name })
    await user.click(button)
    expect(button.getAttribute("aria-pressed")).toBe("true")
    expect(status.textContent).toContain(i < rooms.length - 1 ? room.line : "The tree is lit!")
  }
  await user.click(screen.getByRole("button", { name: "Lights off" }))
  expect(status.textContent).toContain("Tap a window")
})

test("each envelope shows one name and is hidden again on close", async () => {
  const user = userEvent.setup()
  render(<GiftSwap />)
  await user.click(screen.getByRole("button", { name: "Draw names" }))
  expect(screen.getByRole("alert").textContent).toContain("at least 3")

  const names = ["Asha", "Ben", "Cara"]
  await user.type(screen.getByRole("textbox"), names.join("\n"))
  await user.click(screen.getByRole("button", { name: "Draw names" }))
  const received: string[] = []
  for (const name of names) {
    await user.click(screen.getByRole("button", { name: `Envelope for ${name}` }))
    const dialog = await screen.findByRole("dialog", { name: `${name}, your gift goes to` })
    received.push(dialog.querySelector(".reveal-name")!.textContent!)
    await user.click(screen.getByRole("button", { name: "Keep it secret" }))
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  }
  expect(received.sort()).toEqual(names)
  expect(screen.getByRole("status").textContent).toContain("3 of 3")
})

test("every cracker is pulled once before any repeats", async () => {
  const user = userEvent.setup()
  render(<Cracker />)
  const seen = new Set<string>()
  for (let i = 0; i < crackers.length; i++) {
    await user.click(screen.getByRole("button"))
    seen.add(document.querySelector(".slip-joke")!.textContent!)
  }
  expect(seen.size).toBe(crackers.length)
})

test("an agent can find and use every control", async () => {
  render(<Home />)
  const entries = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed")
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy()
  const labels = entries.map((entry) => entry.label)
  for (const label of ["Start the elf chase", "Light every window", "Knock on the front door", "Who is swapping gifts?", "Card design", "Download card"]) {
    expect(labels).toContain(label)
  }
  const result = await agent.act({ steps: [{ ref: "Card design", action: "setValue", args: ["village"] }] })
  expect(result.ok, result.error?.message).toBe(true)
  expect(screen.getByRole("img", { name: /village design/ })).toBeTruthy()
})

test("the elf turns off a window unless he is caught there", () => {
  const playing = (part: Partial<Chase>): Chase => ({ ...quiet, phase: "playing", ...part })
  const visit = chase(playing({ lit: ["it", "hr"] }), { type: "arrive", pick: 0.9 })
  expect(visit.elf).toBe("hr")
  expect(chase(visit, { type: "leave" })).toMatchObject({ lit: ["it"], elf: null, caught: 0 })
  expect(chase(visit, { type: "press", room: "hr" })).toMatchObject({ lit: ["it", "hr"], elf: null, caught: 1 })
  expect(chase(visit, { type: "press", room: "it" })).toBe(visit)
  expect(chase(playing({}), { type: "arrive", pick: 0 }).elf).toBeNull()
})

test("the chase is won only with every window lit and enough catches", () => {
  const all = rooms.map((room) => room.id)
  const near: Chase = { ...quiet, phase: "playing", lit: all.slice(0, 11), caught: catches }
  expect(chase(near, { type: "gifts" }).phase).toBe("won")
  expect(chase({ ...near, caught: catches - 1 }, { type: "gifts" }).phase).toBe("playing")
  expect(chase({ ...near, lit: all, caught: catches - 1, elf: "it" }, { type: "press", room: "it" }).phase).toBe("won")
})

test("a full chase can be played and saves the best time", () => {
  vi.useFakeTimers()
  try {
    render(<Office />)
    fireEvent.click(screen.getByRole("button", { name: "Start the elf chase" }))
    for (const room of rooms) fireEvent.click(screen.getByRole("button", { name: room.name }))
    for (let i = 0; i < catches; i++) {
      for (let wait = 0; wait < 30 && !document.querySelector("[data-elf]"); wait++) act(() => void vi.advanceTimersByTime(100))
      fireEvent.click(document.querySelector("[data-elf]")!)
    }
    expect(screen.getAllByRole("status")[0].textContent).toMatch(/Party saved in \d+\.\d seconds! That's the best time yet/)
    expect(screen.getByText(/^Best time:/)).toBeTruthy()
  } finally {
    vi.useRealTimers()
  }
})

test("knocking on the door brings a visitor", async () => {
  const user = userEvent.setup()
  render(<Office />)
  await user.click(screen.getByRole("button", { name: "Knock on the front door" }))
  expect(screen.getByText(/Delivery for everyone/)).toBeTruthy()
})
