"use client"

import { useEffect, useRef, useState } from "react"
import { drop, field, newStack, slide, type StackState } from "@/lib/stack-game"
import { Stage, type GameProps, type Phase } from "./stage"

const wraps = ["#c22a41", "#249484", "#f5f9f8", "#ffc94d"]
const ribbons = ["#ffffff", "#ffc94d", "#c22a41", "#c22a41"]

function paint(c: CanvasRenderingContext2D, state: StackState, playing: boolean) {
  c.fillStyle = "#0c2b30"
  c.fillRect(0, 0, field.width, field.height)
  const lift = Math.max(0, state.blocks.length - 8) * field.block
  const floor = field.height - 16 + lift
  c.fillStyle = "#f5f9f8"
  c.fillRect(0, floor, field.width, 16)

  const present = (x: number, width: number, row: number) => {
    const y = floor - (row + 1) * field.block
    c.fillStyle = wraps[row % 4]
    c.fillRect(x, y + 1, width, field.block - 2)
    c.fillStyle = ribbons[row % 4]
    const band = Math.min(12, width / 3)
    c.fillRect(x + width / 2 - band / 2, y + 1, band, field.block - 2)
  }
  state.blocks.forEach((block, row) => present(block.x, block.width, row))
  if (playing) present(state.moving.x, state.moving.width, state.blocks.length)
}

function PresentStack({ onFinish, play }: GameProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const stack = useRef(newStack())
  const [phase, setPhase] = useState<Phase>("ready")
  const [round, setRound] = useState(0)
  const [hud, setHud] = useState({ points: 0, height: 0 })
  const playing = phase === "playing"

  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (!context) return
    context.setTransform(2, 0, 0, 2, 0, 0)
    paint(context, stack.current, playing)
    if (!playing) return
    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      stack.current = slide(stack.current, Math.min(Math.max(now - last, 0) / 1000, 0.05))
      last = now
      paint(context, stack.current, true)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing, round])

  function start() {
    stack.current = newStack()
    setHud({ points: 0, height: 0 })
    setPhase("playing")
    setRound((count) => count + 1)
    canvas.current?.focus({ preventScroll: true })
  }

  function release() {
    if (!playing) return
    const { state, result } = drop(stack.current)
    stack.current = state
    setHud({ points: state.points, height: state.blocks.length - 1 })
    if (result === "miss") {
      play("bad")
      setPhase("done")
      onFinish(state.points)
    } else {
      play("good")
    }
  }

  return (
    <Stage
      phase={phase}
      points={hud.points}
      meter={`${hud.height} ${hud.height === 1 ? "present" : "presents"} high`}
      how="Tap or press Space to drop each present on the pile. Anything hanging over gets cut off. Land it perfectly for double points."
      onStart={start}
    >
      <canvas
        ref={canvas}
        width={field.width * 2}
        height={field.height * 2}
        tabIndex={0}
        role="img"
        aria-label="A growing pile of presents. Press Space to drop the next one."
        className="catch-canvas stack-canvas"
        onPointerDown={release}
        onKeyDown={(event) => {
          if (event.key !== " " && event.key !== "Enter") return
          event.preventDefault()
          if (!event.repeat) release()
        }}
      />
    </Stage>
  )
}

export { PresentStack }
