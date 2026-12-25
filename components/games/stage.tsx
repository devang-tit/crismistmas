import { Button } from "@ui-sdk/react/button"
import type { ReactNode } from "react"
import type { Sound } from "@/lib/sound"

type Phase = "ready" | "playing" | "done"
type GameProps = { onFinish: (points: number) => void; play: (sound: Sound) => void }

type StageProps = {
  phase: Phase
  points?: number
  meter: string
  how: string
  result?: string
  after?: string
  onStart: (event: { timeStamp: number }) => void
  children: ReactNode
}

function Stage({
  phase,
  points,
  meter,
  how,
  result = `${points} points!`,
  after = "Can anyone in the office beat that?",
  onStart,
  children,
}: StageProps) {
  return (
    <div className="stage">
      <div className="stage-bar">
        {points === undefined ? null : (
          <p>
            <strong>{points}</strong> points
          </p>
        )}
        <p>{meter}</p>
        <Button className="pill" onClick={onStart}>
          {phase === "ready" ? "Start" : phase === "playing" ? "Restart" : "Play again"}
        </Button>
      </div>
      <div className="stage-field">
        {children}
        <div role="status" className="stage-status">
          {phase === "playing" ? null : (
            <div className="stage-note">
              {phase === "done" ? <p className="stage-result">{result}</p> : null}
              <p>{phase === "done" ? after : how}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { Stage }
export type { GameProps, Phase }
