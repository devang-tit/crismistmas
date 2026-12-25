"use client"

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog"
import { useSyncExternalStore } from "react"
import { clearScores, noScores, readScores, subscribe, topScores, type GameId } from "@/lib/scores"

function Scoreboard({ game, title }: { game: GameId; title: string }) {
  const scores = useSyncExternalStore(subscribe, readScores, noScores)
  const top = topScores(scores, game)

  return (
    <div className="scoreboard">
      <h3 className="scoreboard-title">{title} top 5</h3>
      {top.length ? (
        <ol>
          {top.map((score, i) => (
            <li key={score.name} data-first={i === 0 || undefined}>
              <span className="score-name">{score.name}</span>
              <span className="score-points">{score.points}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p>No scores yet. First place is free for the taking.</p>
      )}
      {scores.length ? (
        <AlertDialog>
          <AlertDialogTrigger className="clear-scores">Clear all scores</AlertDialogTrigger>
          <AlertDialogBackdrop />
          <AlertDialogContent>
            <AlertDialogTitle>Clear every score?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the scores for all three games from this device. You can&apos;t get them back.
            </AlertDialogDescription>
            <div className="flex flex-wrap gap-3">
              <AlertDialogClose>Keep them</AlertDialogClose>
              <AlertDialogClose
                value="confirm"
                className="pill pill-berry"
                data-agent-confirm="Removes every game score from this device"
                onClick={clearScores}
              >
                Remove scores
              </AlertDialogClose>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      ) : null}
    </div>
  )
}

export { Scoreboard }
