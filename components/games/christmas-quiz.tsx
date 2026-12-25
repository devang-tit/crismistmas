"use client"

import { Button } from "@ui-sdk/react/button"
import { useEffect, useEffectEvent, useRef, useState } from "react"
import { answerPoints, dealQuiz, rounds } from "@/lib/quiz"
import { Stage, type GameProps, type Phase } from "./stage"

function ChristmasQuiz({ onFinish, play }: GameProps) {
  const field = useRef<HTMLDivElement>(null)
  const asked = useRef(0)
  const [phase, setPhase] = useState<Phase>("ready")
  const [quiz, setQuiz] = useState<ReturnType<typeof dealQuiz>>([])
  const [at, setAt] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [points, setPoints] = useState(0)
  const question = quiz[at]

  const next = useEffectEvent(() => {
    setPicked(null)
    if (at + 1 < quiz.length) {
      asked.current = performance.now()
      setAt(at + 1)
      field.current?.focus({ preventScroll: true })
      return
    }
    setPhase("done")
    onFinish(points)
  })

  useEffect(() => {
    if (picked === null) return
    const timer = setTimeout(() => next(), 1500)
    return () => clearTimeout(timer)
  }, [picked])

  function start(now: number) {
    asked.current = now
    setQuiz(dealQuiz())
    setAt(0)
    setPicked(null)
    setPoints(0)
    setPhase("playing")
    field.current?.focus({ preventScroll: true })
  }

  function answer(option: string, now: number) {
    if (phase !== "playing" || picked !== null) return
    setPicked(option)
    const right = option === question.right
    play(right ? "good" : "bad")
    if (right) setPoints(points + answerPoints((now - asked.current) / 1000))
  }

  return (
    <Stage
      phase={phase}
      points={points}
      meter={phase === "playing" ? `Question ${at + 1} of ${rounds}` : `${rounds} questions`}
      how="Each right answer is 20 points, plus up to 10 more for being quick. Asking the next desk is allowed."
      onStart={(event) => start(event.timeStamp)}
    >
      <div ref={field} tabIndex={-1} role="group" aria-label="Quiz question" className="quiz">
        {phase === "playing" && question ? (
          <>
            <p className="quiz-ask">{question.ask}</p>
            <div className="quiz-options">
              {question.options.map((option) => (
                <Button
                  key={option}
                  className="quiz-option"
                  data-right={(picked !== null && option === question.right) || undefined}
                  data-wrong={(picked === option && option !== question.right) || undefined}
                  onClick={(event) => answer(option, event.timeStamp)}
                >
                  {option}
                </Button>
              ))}
            </div>
            <p role="status" className="quiz-reply">
              {picked === null ? null : picked === question.right ? "Correct!" : `It's ${question.right}.`}
            </p>
          </>
        ) : null}
      </div>
    </Stage>
  )
}

export { ChristmasQuiz }
