"use client"

import { Toggle } from "@ui-sdk/react/toggle"
import { useSyncExternalStore } from "react"
import { isMuted, setMuted, subscribeMuted } from "@/lib/sound"

function SoundToggle({ label, className }: { label: string; className: string }) {
  const muted = useSyncExternalStore(subscribeMuted, isMuted, isMuted)
  return (
    <Toggle pressed={!muted} onPressedChange={(on) => setMuted(!on)} className={`pill pill-dot ${className}`}>
      {label}
    </Toggle>
  )
}

export { SoundToggle }
