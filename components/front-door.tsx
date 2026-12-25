"use client"

import { Button } from "@ui-sdk/react/button"
import { useEffect, useRef, useState } from "react"
import { visitors } from "@/lib/content"
import { playNotes } from "@/lib/sound"
import { Character } from "./character"

function FrontDoor() {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [knocks, setKnocks] = useState(0)
  const [open, setOpen] = useState(false)
  const visitor = visitors[(knocks + visitors.length - 1) % visitors.length]

  useEffect(() => () => clearTimeout(timer.current), [])

  function knock() {
    if (open) return
    playNotes([659.25, 523.25], 0.25)
    setKnocks((count) => count + 1)
    setOpen(true)
    timer.current = setTimeout(() => setOpen(false), 3500)
  }

  return (
    <div className="door-area">
      <p role="status" className="door-line">
        {open ? <span>{visitor.line}</span> : null}
      </p>
      <Button className="door" data-open-door={open || undefined} aria-label="Knock on the front door" onClick={knock}>
        <span aria-hidden="true" className="door-hall">
          {open ? <Character who={visitor.who} /> : null}
        </span>
        <Leaf side="left" />
        <Leaf side="right" />
      </Button>
    </div>
  )
}

function Leaf({ side }: { side: "left" | "right" }) {
  return (
    <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true" className="door-leaf" data-side={side}>
      <path d="M0 0h60v100H0z" fill="#5c1020" />
      <path d="M5 6h50v94H5z" fill="#ffd982" />
      <circle cx="30" cy="34" r="14" fill="none" stroke="#17695f" strokeWidth="8" />
      <path d="M30 48l-8 8V45zM30 48l8 8V45z" fill="#c22a41" />
    </svg>
  )
}

export { FrontDoor }
