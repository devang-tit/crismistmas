"use client"

import { Button } from "@ui-sdk/react/button"
import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent } from "react"
import { Character, type Who } from "../character"
import { Stage, type GameProps, type Phase } from "./stage"

type Peek = { id: number; who: Who; hit: boolean }

const seconds = 30
const spots = 9
const names: Record<Who, string> = { elf: "elf", snowman: "golden snowman", cat: "office cat" }
const worth: Record<Who, number> = { elf: 10, snowman: 30, cat: -20 }

function pickWho(): Who {
  const roll = Math.random()
  return roll < 0.1 ? "snowman" : roll < 0.32 ? "cat" : "elf"
}

function SnowballFight({ onFinish, play }: GameProps) {
  const field = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>("ready")
  const [round, setRound] = useState(0)
  const [points, setPoints] = useState(0)
  const [left, setLeft] = useState(seconds)
  const [peeks, setPeeks] = useState<Record<number, Peek>>({})

  const finish = useEffectEvent(() => {
    setPhase("done")
    setPeeks({})
    onFinish(points)
  })

  const appear = useEffectEvent((id: number) => {
    const free = Array.from({ length: spots }, (_, i) => i).filter((i) => !peeks[i])
    if (!free.length) return
    const spot = free[Math.floor(Math.random() * free.length)]
    setPeeks((now) => ({ ...now, [spot]: { id, who: pickWho(), hit: false } }))
    return spot
  })

  function leave(spot: number, id: number) {
    setPeeks((now) => {
      if (now[spot]?.id !== id) return now
      const rest = { ...now }
      delete rest[spot]
      return rest
    })
  }

  useEffect(() => {
    if (!round) return
    const began = performance.now()
    const timers = new Set<ReturnType<typeof setTimeout>>()
    let id = 0

    function later(run: () => void, delay: number) {
      const timer = setTimeout(() => {
        timers.delete(timer)
        run()
      }, delay)
      timers.add(timer)
    }

    function next() {
      const pace = Math.min((performance.now() - began) / 1000 / seconds, 1)
      const peek = ++id
      const spot = appear(peek)
      if (spot !== undefined) later(() => leave(spot, peek), 1350 - pace * 600)
      later(next, 750 - pace * 370)
    }
    later(next, 400)

    const clock = setInterval(() => {
      const rest = Math.max(0, Math.ceil(seconds - (performance.now() - began) / 1000))
      setLeft(rest)
      if (rest) return
      stop()
      finish()
    }, 200)

    function stop() {
      clearInterval(clock)
      timers.forEach(clearTimeout)
    }
    return stop
  }, [round])

  function start() {
    setPeeks({})
    setPoints(0)
    setLeft(seconds)
    setPhase("playing")
    setRound((count) => count + 1)
    field.current?.focus({ preventScroll: true })
  }

  function throwAt(spot: number) {
    const peek = peeks[spot]
    if (phase !== "playing" || !peek || peek.hit) return
    setPeeks((now) => ({ ...now, [spot]: { ...peek, hit: true } }))
    setPoints((now) => Math.max(0, now + worth[peek.who]))
    play(peek.who === "cat" ? "bad" : "good")
  }

  function pressNumber(event: KeyboardEvent) {
    const spot = Number(event.key) - 1
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (Number.isInteger(spot) && spot >= 0 && spot < spots) throwAt(spot)
  }

  return (
    <Stage
      phase={phase}
      points={points}
      meter={`${left} seconds left`}
      how="Tap the elves, or press keys 1 to 9. Elves are 10, golden snowmen are 30. Hit the office cat and you lose 20."
      onStart={start}
    >
      <div ref={field} tabIndex={-1} role="group" aria-label="Snowball targets" className="targets" onKeyDown={pressNumber}>
        {Array.from({ length: spots }, (_, spot) => {
          const peek = peeks[spot]
          return (
            <Button
              key={spot}
              className="target"
              aria-label={`Target ${spot + 1}, ${peek ? (peek.hit ? "hit" : names[peek.who]) : "empty"}`}
              onClick={() => throwAt(spot)}
            >
              <span aria-hidden="true" className="target-number">
                {spot + 1}
              </span>
              {peek ? <Character key={peek.id} who={peek.who} hit={peek.hit} /> : null}
            </Button>
          )
        })}
      </div>
    </Stage>
  )
}

export { SnowballFight }
