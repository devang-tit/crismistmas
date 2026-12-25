"use client"

import { Toggle } from "@ui-sdk/react/toggle"
import { useEffect, useState } from "react"
import { playJingle } from "@/lib/jingle"

function MusicToggle() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (playing) return playJingle()
  }, [playing])

  return (
    <Toggle pressed={playing} onPressedChange={setPlaying} className="pill pill-ghost">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
        <path d="M9 4l11-2v13a3.5 3 0 11-2-2.7V6.4L11 7.700V18a3.5 3 0 11-2-2.7z" />
      </svg>
      Jingle Bells
    </Toggle>
  )
}

export { MusicToggle }
