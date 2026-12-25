"use client"

import { Button } from "@ui-sdk/react/button"
import { useEffect, useEffectEvent, useRef, useState } from "react"
import { playNotes } from "@/lib/sound"
import { Stage, type GameProps, type Phase } from "./stage"

const bulbs = [
  { name: "Red", note: 392 },
  { name: "Gold", note: 523.25 },
  { name: "Green", note: 659.25 },
  { name: "White", note: 783.99 },
]

function pickBulb() {
  return Math.floor(Math.random() * bulbs.length)
}

function FollowLights({ onFinish, play }: GameProps) {
  const field = useRef<HTMLDivElement>(null)
  const glow = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [phase, setPhase] = useState<Phase>("ready")
  const [tune, setTune] = useState<number[]>([])
  const [watching, setWatching] = useState(false)
  const [at, setAt] = useState(0)
  const [lit, setLit] = useState<number | null>(null)
  const [points, setPoints] = useState(0)

  const shine = useEffectEvent((bulb: number) => {
    setLit(bulb)
    playNotes([bulbs[bulb].note], 0)
  })

  useEffect(() => {
    if (!watching) return
    const beat = Math.max(330, 640 - tune.length * 30)
    const timers = tune.flatMap((bulb, i) => [
      setTimeout(() => shine(bulb), 800 + i * beat),
      setTimeout(() => setLit(null), 800 + (i + 0.7) * beat),
    ])
    timers.push(setTimeout(() => setWatching(false), 800 + tune.length * beat))
    return () => timers.forEach(clearTimeout)
  }, [watching, tune])

  useEffect(() => () => clearTimeout(glow.current), [])

  function start() {
    clearTimeout(glow.current)
    setLit(null)
    setTune([pickBulb(), pickBulb()])
    setAt(0)
    setPoints(0)
    setWatching(true)
    setPhase("playing")
    field.current?.focus({ preventScroll: true })
  }

  function press(bulb: number) {
    if (phase !== "playing" || watching) return
    if (tune[at] !== bulb) {
      play("bad")
      setPhase("done")
      onFinish(points)
      return
    }
    playNotes([bulbs[bulb].note], 0)
    setLit(bulb)
    clearTimeout(glow.current)
    glow.current = setTimeout(() => setLit(null), 220)
    if (at + 1 < tune.length) {
      setAt(at + 1)
      return
    }
    setPoints(points + tune.length * 10)
    setTune([...tune, pickBulb()])
    setAt(0)
    setWatching(true)
  }

  return (
    <Stage
      phase={phase}
      points={points}
      meter={phase !== "playing" ? "Memory game" : watching ? "Watch the lights" : `Your turn: ${at} of ${tune.length}`}
      how="Watch the lights, then press them in the same order. The tune gets one note longer every round. One mistake ends it."
      onStart={start}
    >
      <div ref={field} tabIndex={-1} role="group" aria-label="Christmas lights" className="lights" data-watching={watching || undefined}>
        {bulbs.map((bulb, i) => (
          <Button key={bulb.name} className="light" data-color={bulb.name} data-lit={lit === i || undefined} onClick={() => press(i)}>
            <svg viewBox="0 0 60 80" aria-hidden="true">
              <path d="M20 2h20v18H20z" fill="#5f7d7b" />
              <path d="M18 18h24c12 14 14 22 14 32 0 16-12 28-26 28S4 66 4 50c0-10 2-18 14-32z" fill="currentColor" />
            </svg>
            <span>{bulb.name}</span>
          </Button>
        ))}
        <p role="status" className="sr-only">
          {phase !== "playing" ? null : lit !== null && watching ? bulbs[lit].name : watching ? "Watch" : "Your turn"}
        </p>
      </div>
    </Stage>
  )
}

export { FollowLights }
