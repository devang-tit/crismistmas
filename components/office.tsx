"use client"

import { Button } from "@ui-sdk/react/button"
import { Toggle } from "@ui-sdk/react/toggle"
import { useEffect, useEffectEvent, useReducer, useRef, useState, useSyncExternalStore } from "react"
import { readBest, saveTime, subscribeBest } from "@/lib/best-time"
import { office, rooms, type RoomId } from "@/lib/content"
import { catches, chase, quiet } from "@/lib/elf-chase"
import { playSound } from "@/lib/sound"
import { Character } from "./character"
import { FrontDoor } from "./front-door"
import { MusicToggle } from "./music-toggle"
import { OfficeSign } from "./office-sign"
import { RoofTree } from "./roof-tree"
import { Scene } from "./scene"
import { Snow } from "./snow"
import { SoundToggle } from "./sound-toggle"

const noBest = () => null

function Office() {
  const building = useRef<HTMLDivElement>(null)
  const [state, send] = useReducer(chase, quiet)
  const [sleigh, setSleigh] = useState(0)
  const best = useSyncExternalStore(subscribeBest, readBest, noBest)
  const { phase, lit, elf, caught, visits, time } = state
  const playing = phase === "playing"
  const full = lit.length === rooms.length
  const party = full && !playing

  useEffect(() => {
    if (!playing) return
    const wait = elf ? 1250 - caught * 120 : visits || caught ? 850 : 1600
    const timer = setTimeout(() => {
      if (elf) playSound("bad")
      send(elf ? { type: "leave" } : { type: "arrive", pick: Math.random() })
    }, wait)
    return () => clearTimeout(timer)
  }, [playing, elf, caught, visits])

  useEffect(() => {
    if (!playing) return
    const began = performance.now()
    const clock = setInterval(() => {
      send({ type: "tick", time: Math.round((performance.now() - began) / 100) / 10 })
    }, 100)
    const flights = setInterval(() => setSleigh((count) => count + 1), 8000)
    return () => {
      clearInterval(clock)
      clearInterval(flights)
    }
  }, [playing])

  const celebrate = useEffectEvent(() => {
    saveTime(time)
    playSound("win")
  })
  useEffect(() => {
    if (phase === "won") celebrate()
  }, [phase])

  function start() {
    setSleigh(0)
    send({ type: "start" })
    building.current?.scrollIntoView({ block: "nearest" })
  }

  function press(room: RoomId) {
    if (elf === room || !lit.includes(room)) playSound("good")
    send({ type: "press", room })
  }

  return (
    <section className="night">
      <Snow party={party} />
      <div className="night-inner">
        <div className="night-copy">
          <h1 className="shout">{office.greeting}</h1>
          <p className="lede">
            A cheeky elf is loose in the office, switching off the lights. Light all {rooms.length} windows and catch
            him {catches} times to save the party.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button className="pill" onClick={playing ? () => send({ type: "stop" }) : start}>
              {playing ? "Stop the chase" : phase === "won" ? "Chase him again" : "Start the elf chase"}
            </Button>
            {playing ? null : (
              <Button className="pill pill-ghost" onClick={() => send({ type: "all", on: !full })}>
                {full ? "Lights off" : "Light every window"}
              </Button>
            )}
          </div>
          <p className="best-time">{best === null ? "No best time yet." : `Best time: ${best.toFixed(1)} seconds`}</p>
          <div className="flex flex-wrap gap-3">
            <MusicToggle />
            <SoundToggle label="Sound effects" className="pill-ghost" />
          </div>
          <p>
            <a href="#games" className="more-games">
              More games below
            </a>
          </p>
        </div>

        <div className="block-wrap">
          <RoofTree lit={lit.length} />
          {party || (playing && sleigh) ? (
            <Button
              key={party ? "party" : sleigh}
              className="sleigh"
              aria-label="Tap Santa's sleigh"
              onClick={() => {
                playSound("win")
                send({ type: "gifts" })
                if (playing) setSleigh(0)
              }}
            >
              <Sleigh />
            </Button>
          ) : null}
          <div ref={building} className="block" data-playing={playing || undefined}>
            <div className="roof-snow" />
            <OfficeSign />
            <div className="board">
              {playing ? (
                <>
                  <p>
                    <strong>{lit.length}</strong>/{rooms.length} lit
                  </p>
                  <p>
                    <strong>{caught}</strong>/{catches} caught
                  </p>
                  <p>
                    <strong>{time.toFixed(1)}</strong>s
                  </p>
                  <p role="status" className="sr-only">
                    {state.news}
                  </p>
                </>
              ) : (
                <p role="status">
                  <FreeLine latest={state.latest} won={phase === "won"} full={full} time={time} best={best} />
                </p>
              )}
            </div>
            <div role="group" aria-label="Office windows" className="windows">
              {rooms.map((room) => (
                <Toggle
                  key={room.id}
                  className="window"
                  data-elf={elf === room.id || undefined}
                  pressed={lit.includes(room.id)}
                  onPressedChange={(on, details) => {
                    if (playing && !on) details.cancel()
                    press(room.id)
                  }}
                >
                  <span className="pane">
                    <Scene room={room.id} />
                    {elf === room.id ? <Character who="elf" /> : null}
                  </span>
                  {room.name}
                </Toggle>
              ))}
            </div>
            <FrontDoor />
          </div>
        </div>
      </div>
      <div className="ground" />
    </section>
  )
}

type FreeLineProps = { latest: RoomId | null; won: boolean; full: boolean; time: number; best: number | null }

function FreeLine({ latest, won, full, time, best }: FreeLineProps) {
  if (won) {
    return (
      <>
        <strong>Party saved in {time.toFixed(1)} seconds!</strong>{" "}
        {best !== null && time <= best ? "That's the best time yet." : `The time to beat is ${best?.toFixed(1)}.`}
      </>
    )
  }
  if (full) return <strong>The tree is lit! Merry Christmas from {office.name}.</strong>
  const room = rooms.find((item) => item.id === latest)
  if (!room) return "Tap a window to see who's partying. Try the sign and the door too."
  return (
    <>
      <strong>{room.name}:</strong> {room.line}
    </>
  )
}

function Sleigh() {
  return (
    <svg viewBox="0 0 300 70" aria-hidden="true" fill="none" stroke="#fff3cf" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 26c4 20 10 24 24 24h34c10 0 14-8 14-20-10 2-14 8-24 8H40c-8 0-14-4-14-16z" fill="#fff3cf" />
      <path d="M14 60h70c8 0 12-4 12-10M30 50v10M66 50v10" strokeWidth="3" />
      <path d="M44 38V22l8-8 8 8v16z" fill="#fff3cf" />
      <path d="M84 36h190" strokeWidth="1.5" />
      {[120, 180, 240].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M0 34c4-6 24-6 30-2l8-14 10 4-4 6-6 12-6 6H6z" fill="#fff3cf" />
          <path d="M4 44l-8 14M10 44l2 16M28 44l-2 14M32 42l12 10M40 18l-4-12M42 18l6-12" strokeWidth="3" />
        </g>
      ))}
    </svg>
  )
}

export { Office }
