"use client"

import { Button } from "@ui-sdk/react/button"
import { useState, type CSSProperties } from "react"
import { office } from "@/lib/content"
import { playNotes } from "@/lib/sound"

const wish = [
  392, 523.25, 523.25, 587.33, 523.25, 493.88, 440, 440, 440, 587.33, 587.33, 659.25, 587.33, 523.25, 493.88, 392,
]
const words = office.name.split(" ")
const letters = words.join("").length

function OfficeSign() {
  const [plays, setPlays] = useState(0)

  function ring() {
    playNotes(Array.from({ length: letters }, (_, i) => wish[i % wish.length]), 0.16)
    setPlays((count) => count + 1)
  }

  return (
    <Button className="block-sign" aria-label={office.name} onClick={ring}>
      <span key={plays} aria-hidden="true" className="sign-words" data-ringing={plays || undefined}>
        {words.map((word, w) => (
          <span key={w} className="sign-word">
            {[...word].map((letter, i) => (
              <span
                key={i}
                className="sign-letter"
                style={{ "--i": words.slice(0, w).join("").length + i } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Button>
  )
}

export { OfficeSign }
