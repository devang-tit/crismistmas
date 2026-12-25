"use client"

import { Button } from "@ui-sdk/react/button"
import { useState } from "react"
import { crackers } from "@/lib/content"
import { shuffle } from "@/lib/gift-swap"

function Cracker() {
  const [pile, setPile] = useState<typeof crackers>([])
  const [pulls, setPulls] = useState(0)
  const slip = pile[0]

  function pull() {
    setPile((current) => {
      if (current.length > 1) return current.slice(1)
      const next = shuffle(crackers)
      return next[0] === current[0] ? [...next.slice(1), next[0]] : next
    })
    setPulls((count) => count + 1)
  }

  return (
    <section className="cracker-band" aria-labelledby="cracker-title">
      <div className="band-inner">
        <h2 id="cracker-title" className="title">
          Pull a cracker
        </h2>
        <p className="lede">One bad joke and one small dare. Read the joke out loud, that&apos;s the rule.</p>
        <div className="cracker" key={pulls} data-pulled={slip ? "" : undefined}>
          <CrackerHalf side="left" />
          <div role="status" className="slip-space">
            {slip ? (
              <div className="slip">
                <p className="slip-joke">{slip.joke}</p>
                <p className="slip-answer">{slip.answer}</p>
                <p className="slip-dare">
                  <strong>Your dare:</strong> {slip.dare}
                </p>
              </div>
            ) : null}
          </div>
          <CrackerHalf side="right" />
        </div>
        <Button className="pill pill-berry" onClick={pull}>
          {slip ? "Pull another" : "Pull it"}
        </Button>
      </div>
    </section>
  )
}

function CrackerHalf({ side }: { side: "left" | "right" }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true" className="cracker-half" data-side={side}>
      <path d="M4 10l14 12L8 36l12 12L8 60l12 12L8 86l10 14L4 110c30 0 50-14 60-34V44C54 24 34 10 4 10z" fill="#b3223a" />
      <path d="M62 42h12v36H62z" fill="#0c2b30" />
      <path d="M74 44c6-20 14-28 30-28h96v88h-96c-16 0-24-8-30-28z" fill="#b3223a" />
      <path d="M112 16h16v88h-16z" fill="#f5f9f8" />
      <path d="M170 38l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffc94d" />
    </svg>
  )
}

export { Cracker }
