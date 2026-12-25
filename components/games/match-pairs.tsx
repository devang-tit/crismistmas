"use client"

import { Button } from "@ui-sdk/react/button"
import { useEffect, useRef, useState } from "react"
import { rooms } from "@/lib/content"
import { shuffle } from "@/lib/gift-swap"
import { Scene } from "../scene"
import { Stage, type GameProps, type Phase } from "./stage"

const pairs = 6
const blank = rooms.slice(0, pairs).flatMap((room) => [room, room])

function deal() {
  const chosen = shuffle(rooms).slice(0, pairs)
  return shuffle([...chosen, ...chosen])
}

function scorePairs(misses: number, seconds: number) {
  return Math.max(20, 300 - misses * 8 - Math.floor(seconds) * 2)
}

function MatchPairs({ onFinish, play }: GameProps) {
  const field = useRef<HTMLDivElement>(null)
  const began = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [phase, setPhase] = useState<Phase>("ready")
  const [cards, setCards] = useState<(typeof rooms)[number][]>(blank)
  const [open, setOpen] = useState<number[]>([])
  const [found, setFound] = useState<string[]>([])
  const [misses, setMisses] = useState(0)
  const [points, setPoints] = useState(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  function start(now: number) {
    clearTimeout(timer.current)
    began.current = now
    setCards(deal())
    setOpen([])
    setFound([])
    setMisses(0)
    setPoints(scorePairs(0, 0))
    setPhase("playing")
    field.current?.focus({ preventScroll: true })
  }

  function flip(index: number, now: number) {
    if (phase !== "playing" || found.includes(cards[index].id) || open.includes(index)) return
    clearTimeout(timer.current)
    if (open.length !== 1) {
      setOpen([index])
      return
    }
    if (cards[open[0]].id !== cards[index].id) {
      setOpen([open[0], index])
      setMisses(misses + 1)
      setPoints(scorePairs(misses + 1, 0))
      play("bad")
      timer.current = setTimeout(() => setOpen([]), 900)
      return
    }
    const all = [...found, cards[index].id]
    setFound(all)
    setOpen([])
    play("good")
    if (all.length < pairs) return
    const total = scorePairs(misses, (now - began.current) / 1000)
    setPoints(total)
    setPhase("done")
    onFinish(total)
  }

  return (
    <Stage
      phase={phase}
      points={points}
      meter={`${found.length} of ${pairs} pairs, ${misses} ${misses === 1 ? "miss" : "misses"}`}
      how="Turn over two cards at a time and find the matching parties. You start with 300 points and lose some for every miss and second."
      onStart={(event) => start(event.timeStamp)}
    >
      <div ref={field} tabIndex={-1} role="group" aria-label="Cards" className="cards">
        {cards.map((room, index) => {
          const matched = found.includes(room.id)
          const shown = matched || open.includes(index)
          return (
            <Button
              key={index}
              className="flip"
              data-shown={shown || undefined}
              data-matched={matched || undefined}
              aria-label={`Card ${index + 1}, ${shown ? room.name : "face down"}${matched ? ", matched" : ""}`}
              onClick={(event) => flip(index, event.timeStamp)}
            >
              {shown ? <Scene room={room.id} fit="meet" /> : <CardBack />}
            </Button>
          )
        })}
      </div>
    </Stage>
  )
}

function CardBack() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className="flip-back">
      <path d="M60 17v56M36 31l48 28M84 31L36 59M52 21l8 8 8-8M52 69l8-8 8 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export { MatchPairs, scorePairs }
