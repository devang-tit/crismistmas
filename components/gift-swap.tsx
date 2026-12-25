"use client"

import { Button } from "@ui-sdk/react/button"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Textarea } from "@ui-sdk/react/textarea"
import { useState } from "react"
import { drawPairs, findProblem, readNames, type Pair } from "@/lib/gift-swap"

function GiftSwap() {
  const [text, setText] = useState("")
  const [problem, setProblem] = useState<string | null>(null)
  const [pairs, setPairs] = useState<Pair[]>([])
  const [opened, setOpened] = useState<string[]>([])

  function draw() {
    const names = readNames(text)
    const found = findProblem(names)
    setProblem(found)
    if (found) return
    setPairs(drawPairs(names))
    setOpened([])
  }

  return (
    <section className="band-inner swap" aria-labelledby="swap-title">
      <div className="grid content-start gap-6">
        <div>
          <h2 id="swap-title" className="title">
            Gift swap
          </h2>
          <p className="lede">
            Add everyone&apos;s name, draw, then pass this screen around. Each person opens only their own envelope.
          </p>
        </div>
        <Field>
          <FieldLabel>Who is swapping gifts?</FieldLabel>
          <Textarea rows={6} value={text} onValueChange={setText} placeholder={"One name per line"} />
          <FieldDescription>Names stay on this device and disappear when the page is closed.</FieldDescription>
        </Field>
        <div className="flex flex-wrap items-center gap-4">
          <Button className="pill pill-berry" onClick={draw}>
            {pairs.length ? "Draw again" : "Draw names"}
          </Button>
          <p role="alert" className="font-semibold text-berry">
            {problem}
          </p>
        </div>
      </div>

      <div className="envelopes">
        {pairs.length ? (
          <>
            <p role="status" className="mb-4 font-semibold">
              {opened.length} of {pairs.length} envelopes opened
            </p>
            <ul className="envelope-grid">
              {pairs.map(({ giver, receiver }) => (
                <li key={giver}>
                  <Dialog
                    onOpenChange={(open) => {
                      if (open) setOpened((names) => (names.includes(giver) ? names : [...names, giver]))
                    }}
                  >
                    <DialogTrigger className="envelope" data-opened={opened.includes(giver) || undefined}>
                      <EnvelopeIcon />
                      <span>
                        <span className="sr-only">Envelope for</span>{" "}
                        {giver}
                      </span>
                    </DialogTrigger>
                    <DialogBackdrop />
                    <DialogContent initialFocus="content" className="reveal">
                      <DialogTitle>{giver}, your gift goes to</DialogTitle>
                      <p className="reveal-name">{receiver}</p>
                      <DialogDescription>Close this before you pass the screen on.</DialogDescription>
                      <DialogClose className="pill pill-berry">Keep it secret</DialogClose>
                    </DialogContent>
                  </Dialog>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="envelopes-empty">The envelopes appear here once you draw names.</p>
        )}
      </div>
    </section>
  )
}

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 120 76" aria-hidden="true">
      <path d="M2 2h116v72H2z" fill="#f7dfe2" />
      <path d="M2 2l58 42L118 2z" fill="#eab9c0" />
      <circle cx="60" cy="42" r="11" fill="#b3223a" className="seal" />
    </svg>
  )
}

export { GiftSwap }
