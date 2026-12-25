"use client"

import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { newGame, step, world, type CatchState } from "@/lib/catch-game"
import { Stage, type GameProps, type Phase } from "./stage"

const wraps = ["#c22a41", "#249484", "#f5f9f8"]
const ribbons = ["#ffffff", "#ffc94d", "#c22a41"]

function circle(c: CanvasRenderingContext2D, color: string, x: number, y: number, r: number) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fill()
}

function shape(c: CanvasRenderingContext2D, color: string, points: number[]) {
  c.fillStyle = color
  c.beginPath()
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.fill()
}

function paint(c: CanvasRenderingContext2D, state: CatchState) {
  c.fillStyle = "#0c2b30"
  c.fillRect(0, 0, world.width, world.height)
  c.fillStyle = "#f5f9f8"
  c.fillRect(0, 404, world.width, 16)

  for (const item of state.items) {
    const { x, y } = item
    if (item.kind === "gift") {
      c.fillStyle = wraps[item.color]
      c.fillRect(x - 19, y - 17, 38, 36)
      c.fillStyle = ribbons[item.color]
      c.fillRect(x - 4, y - 17, 8, 36)
      c.fillRect(x - 19, y - 3, 38, 7)
      circle(c, ribbons[item.color], x - 7, y - 21, 6)
      circle(c, ribbons[item.color], x + 7, y - 21, 6)
    } else if (item.kind === "star") {
      const points: number[] = []
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5 - Math.PI / 2
        points.push(x + Math.cos(angle) * (i % 2 ? 11 : 25), y + Math.sin(angle) * (i % 2 ? 11 : 25))
      }
      shape(c, "#ffc94d", points)
    } else {
      shape(c, "#7f9297", [x - 20, y + 6, x - 12, y - 15, x + 8, y - 18, x + 21, y - 2, x + 14, y + 16, x - 10, y + 17])
      shape(c, "#5b6c71", [x - 10, y + 17, x - 2, y - 2, x + 21, y - 2, x + 14, y + 16])
    }
  }

  const x = state.x
  circle(c, "#f2c09a", x, 340, 20)
  shape(c, "#c22a41", [x - 22, 330, x + 4, 294, x + 34, 318, x + 22, 332])
  circle(c, "#ffffff", x + 34, 320, 7)
  c.fillStyle = "#ffffff"
  c.fillRect(x - 24, 326, 48, 9)
  circle(c, "#ffffff", x, 354, 16)
  circle(c, "#10282c", x - 7, 341, 2.5)
  circle(c, "#10282c", x + 7, 341, 2.5)
  circle(c, "#c22a41", x, 346, 4)
  shape(c, "#a55a32", [x - world.reach, 366, x + world.reach, 366, x + 38, 406, x - 38, 406])
  c.fillStyle = "#c98544"
  c.fillRect(x - world.reach - 4, 362, world.reach * 2 + 8, 10)
}

function GiftCatch({ onFinish, play }: GameProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const target = useRef(world.width / 2)
  const keys = useRef(0)
  const [phase, setPhase] = useState<Phase>("ready")
  const [round, setRound] = useState(0)
  const [hud, setHud] = useState({ points: 0, left: world.seconds })

  const finish = useEffectEvent((points: number) => {
    setPhase("done")
    onFinish(points)
  })
  const sound = useEffectEvent(play)

  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (!context) return
    context.setTransform(2, 0, 0, 2, 0, 0)
    let state = newGame()
    paint(context, state)
    if (!round) return

    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const seconds = Math.min(Math.max(now - last, 0) / 1000, 0.05)
      last = now
      if (keys.current) target.current = state.x + keys.current * 620 * seconds
      const result = step(state, seconds, target.current)
      state = result.state
      for (const kind of result.caught) sound(kind === "coal" ? "bad" : "good")
      paint(context, state)
      const left = Math.ceil(state.left)
      setHud((old) => (old.points === state.points && old.left === left ? old : { points: state.points, left }))
      if (state.left > 0) frame = requestAnimationFrame(tick)
      else finish(state.points)
    })
    return () => cancelAnimationFrame(frame)
  }, [round])

  function start() {
    target.current = world.width / 2
    keys.current = 0
    setHud({ points: 0, left: world.seconds })
    setPhase("playing")
    setRound((count) => count + 1)
    canvas.current?.focus({ preventScroll: true })
  }

  function aim(event: PointerEvent<HTMLCanvasElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    target.current = ((event.clientX - box.left) / box.width) * world.width
  }

  function press(event: KeyboardEvent, down: boolean) {
    const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0
    if (!direction) return
    event.preventDefault()
    if (down) keys.current = direction
    else if (keys.current === direction) keys.current = 0
  }

  return (
    <Stage
      phase={phase}
      points={hud.points}
      meter={`${hud.left} seconds left`}
      how="Move Santa with your mouse, finger or arrow keys. Presents are 10, stars are 25, and coal costs you 15."
      onStart={start}
    >
      <canvas
        ref={canvas}
        width={world.width * 2}
        height={world.height * 2}
        tabIndex={0}
        role="img"
        aria-label="Santa catching falling presents. Use the left and right arrow keys."
        className="catch-canvas"
        data-playing={phase === "playing" || undefined}
        onPointerMove={aim}
        onPointerDown={aim}
        onKeyDown={(event) => press(event, true)}
        onKeyUp={(event) => press(event, false)}
        onBlur={() => {
          keys.current = 0
        }}
      />
    </Stage>
  )
}

export { GiftCatch }
