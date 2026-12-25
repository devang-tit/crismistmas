"use client"

import { Button } from "@ui-sdk/react/button"
import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent } from "react"
import { Stage, type GameProps, type Phase } from "./stage"

type Who = "elf" | "snowman" | "cat"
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

function Character({ who, hit }: { who: Who; hit: boolean }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className="character">
      {who === "elf" ? (
        <>
          <path d="M34 90c0-22 52-22 52 0z" fill="#249484" />
          <path d="M38 50L18 40l14 20zM82 50l20-10-14 20z" fill="#e0a77f" />
          <circle cx="60" cy="52" r="24" fill="#f2c09a" />
          <path d="M34 42C40 14 64 4 88 8c-8 6-6 18-2 34z" fill="#c22a41" />
          <path d="M32 38h56v8H32z" fill="#ffffff" />
          <circle cx="89" cy="9" r="6" fill="#ffc94d" />
          <path d="M50 64q10 9 20 0" fill="none" stroke="#10282c" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : who === "snowman" ? (
        <>
          <circle cx="60" cy="92" r="30" fill="#ffc94d" />
          <circle cx="60" cy="52" r="24" fill="#ffc94d" />
          <path d="M36 32h48v-6H36zM44 28V8h32v20z" fill="#10282c" />
          <path d="M58 54l-22 6 22 4z" fill="#d9573f" />
          <path d="M40 72h40v8H40z" fill="#c22a41" />
        </>
      ) : (
        <>
          <path d="M30 90c0-24 60-24 60 0z" fill="#dce8e5" />
          <path d="M36 46V16l18 14zM84 46V16L66 30z" fill="#dce8e5" />
          <circle cx="60" cy="50" r="26" fill="#dce8e5" />
          <path d="M55 56h10l-5 6zM32 56l14 2M32 64l14-2M88 56l-14 2M88 64l-14-2" fill="#c22a41" stroke="#10282c" strokeWidth="1.5" />
          <path d="M40 74h40v7H40z" fill="#c22a41" />
          <circle cx="60" cy="82" r="5" fill="#ffc94d" />
        </>
      )}
      {hit ? (
        <path
          d="M60 14l9 13 15-7-2 16 17 5-13 11 9 14-17 1-2 17-14-9-13 11-4-16-17 1 7-15-14-9 15-8-4-16 16 4z"
          fill="#ffffff"
          stroke="#8fd0bd"
          strokeWidth="3"
        />
      ) : (
        <>
          <circle cx="50" cy="48" r="3.2" fill="#10282c" />
          <circle cx="70" cy="48" r="3.2" fill="#10282c" />
        </>
      )}
    </svg>
  )
}

export { SnowballFight }
