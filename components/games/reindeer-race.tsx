"use client"

import { Button } from "@ui-sdk/react/button"
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import { Stage, type GameProps, type Phase } from "./stage"

const finishLine = 40
const racers = [
  { name: "Rudolph", key: "a", nose: "#e2435b" },
  { name: "Dasher", key: "l", nose: "#ffc94d" },
]

function ReindeerRace({ play }: Pick<GameProps, "play">) {
  const field = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>("ready")
  const [round, setRound] = useState(0)
  const [count, setCount] = useState(3)
  const [steps, setSteps] = useState([0, 0])
  const winner = racers[steps.findIndex((step) => step >= finishLine)]
  const running = phase === "playing" && count === 0

  useEffect(() => {
    if (!round) return
    const timer = setInterval(() => setCount((now) => Math.max(0, now - 1)), 800)
    return () => clearInterval(timer)
  }, [round])

  function start() {
    setSteps([0, 0])
    setCount(3)
    setPhase("playing")
    setRound((now) => now + 1)
    field.current?.focus({ preventScroll: true })
  }

  function run(racer: number) {
    if (!running) return
    const next = steps.map((step, i) => (i === racer ? step + 1 : step))
    setSteps(next)
    if (next[racer] < finishLine) return
    setPhase("done")
    play("win")
  }

  function pressKey(event: KeyboardEvent) {
    if (event.repeat) {
      event.preventDefault()
      return
    }
    const racer = racers.findIndex(({ key }) => key === event.key.toLowerCase())
    if (racer >= 0 && !event.ctrlKey && !event.metaKey && !event.altKey) run(racer)
  }

  return (
    <Stage
      phase={phase}
      meter={phase !== "playing" ? "2 players" : count ? `Ready? ${count}` : "Go, go, go!"}
      how="Two players, one screen. Tap your own button as fast as you can, or use the A and L keys. First past the line wins."
      result={winner ? `${winner.name} wins!` : undefined}
      after="Loser fetches the mince pies. Winner stays on."
      onStart={start}
    >
      <div ref={field} tabIndex={-1} role="group" aria-label="Race track" className="race" onKeyDown={pressKey}>
        {racers.map((racer, i) => (
          <div key={racer.name} className="lane" style={{ "--run": steps[i] / finishLine } as CSSProperties}>
            <Reindeer nose={racer.nose} />
          </div>
        ))}
        <div className="race-buttons">
          {racers.map((racer, i) => (
            <Button
              key={racer.name}
              className="racer"
              onPointerDown={() => run(i)}
              onClick={(event) => {
                if (event.detail === 0) run(i)
              }}
            >
              Run {racer.name}
              <span aria-hidden="true" className="racer-key">
                {racer.key.toUpperCase()}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </Stage>
  )
}

function Reindeer({ nose }: { nose: string }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className="reindeer">
      <path d="M84 24C78 14 82 8 80 2M80 12l-8-4M92 22c2-8 8-10 10-18M98 12l8 0" fill="none" stroke="#f5f9f8" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 60L16 84M38 62l4 24M66 62l-6 24M74 58l14 24" stroke="#7d4527" strokeWidth="7" strokeLinecap="round" />
      <path d="M18 48c0-14 14-14 30-14h18l12-12c10-4 24 2 28 14 0 8-14 8-20 8-2 16-8 22-22 22H34c-10 0-16-6-16-18z" fill="#b87043" />
      <path d="M20 40c-8-2-10-8-8-12 6 0 12 4 12 10z" fill="#f5f9f8" />
      <path d="M66 33l12 14-4 8-14-16z" fill="#249484" />
      <circle cx="90" cy="30" r="2.6" fill="#10282c" />
      <circle cx="106" cy="37" r="6" fill={nose} />
    </svg>
  )
}

export { finishLine, ReindeerRace }
