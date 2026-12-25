"use client"

import { Button } from "@ui-sdk/react/button"
import { Toggle } from "@ui-sdk/react/toggle"
import { useState } from "react"
import { office, rooms, type RoomId } from "@/lib/content"
import { MusicToggle } from "./music-toggle"
import { RoofTree } from "./roof-tree"
import { Scene } from "./scene"
import { Snow } from "./snow"

function Office() {
  const [lit, setLit] = useState<RoomId[]>([])
  const [latest, setLatest] = useState<RoomId | null>(null)
  const full = lit.length === rooms.length
  const left = rooms.length - lit.length

  function setRoom(id: RoomId, on: boolean) {
    setLit((current) => (on ? [...current.filter((room) => room !== id), id] : current.filter((room) => room !== id)))
    setLatest(on ? id : null)
  }

  function setAll(on: boolean) {
    setLit(on ? rooms.map((room) => room.id) : [])
    setLatest(null)
  }

  const room = rooms.find((item) => item.id === latest)

  return (
    <section className="night" data-party={full || undefined}>
      <Snow party={full} />
      {full ? <Sleigh /> : null}
      <div className="night-inner">
        <div className="night-copy">
          <h1 className="shout">{office.greeting}</h1>
          <p className="lede">
            Everyone has left their desks for the party. Switch on the windows to see what each team is up to, and
            light the tree on the roof.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button className="pill" onClick={() => setAll(!full)}>
              {full ? "Lights off" : "Light every window"}
            </Button>
            <a href="#games" className="pill pill-ghost">
              Play the games
            </a>
            <MusicToggle />
          </div>
          <div role="status" className="notice">
            {full ? (
              <p>
                <strong>The tree is lit!</strong> Merry Christmas from all of us at {office.name}.
              </p>
            ) : (
              <p>
                {room ? (
                  <>
                    <strong>{room.name}:</strong> {room.line}{" "}
                  </>
                ) : null}
                <span className="whitespace-nowrap">
                  {left} {left === 1 ? "window" : "windows"} to go.
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="block-wrap">
          <RoofTree lit={lit.length} />
          <div className="block">
            <div className="roof-snow" />
            <p className="block-sign">{office.name}</p>
            <div role="group" aria-label="Office windows" className="windows">
              {rooms.map((item) => (
                <Toggle
                  key={item.id}
                  className="window"
                  pressed={lit.includes(item.id)}
                  onPressedChange={(on) => setRoom(item.id, on)}
                >
                  <span className="pane">
                    <Scene room={item.id} />
                  </span>
                  {item.name}
                </Toggle>
              ))}
            </div>
            <Door />
          </div>
        </div>
      </div>
      <div className="ground" />
    </section>
  )
}

function Door() {
  return (
    <svg viewBox="0 0 160 112" aria-hidden="true" className="door">
      <path d="M20 12h120v100H20z" fill="#5c1020" />
      <path d="M28 20h50v92H28zM82 20h50v92H82z" fill="#ffd982" />
      <path d="M8 4h144v10H8z" fill="#ffffff" />
      <circle cx="53" cy="46" r="13" fill="none" stroke="#17695f" strokeWidth="7" />
      <circle cx="107" cy="46" r="13" fill="none" stroke="#17695f" strokeWidth="7" />
      <path d="M53 60l-7 7v-9zM53 60l7 7v-9zM107 60l-7 7v-9zM107 60l7 7v-9z" fill="#c22a41" />
    </svg>
  )
}

function Sleigh() {
  return (
    <svg viewBox="0 0 300 70" aria-hidden="true" className="sleigh" fill="none" stroke="#fff3cf" strokeLinecap="round" strokeLinejoin="round">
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
