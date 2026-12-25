"use client"

import { Button } from "@ui-sdk/react/button"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control"
import { Textarea } from "@ui-sdk/react/textarea"
import { useEffect, useRef, useState } from "react"
import { height, paintCard, width, type Card, type CardDesign } from "@/lib/card"

const designs: { value: CardDesign; label: string }[] = [
  { value: "tree", label: "Tree" },
  { value: "baubles", label: "Baubles" },
  { value: "village", label: "Village" },
]

function CardMaker() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState("")
  const [card, setCard] = useState<Card>({
    design: "tree",
    to: "",
    message: "Thank you for a great year. Enjoy the break, you've earned it!",
    from: "",
  })

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext("2d")
    if (!element || !context) return
    const display = getComputedStyle(element).fontFamily
    const body = getComputedStyle(document.body).fontFamily
    let current = true
    const paint = () => current && paintCard(context, card, display, body)
    paint()
    Promise.all([document.fonts.load(`92px ${display}`), document.fonts.load(`600 34px ${body}`)]).then(paint, paint)
    return () => {
      current = false
    }
  }, [card])

  function change(part: Partial<Card>) {
    setCard((current) => ({ ...current, ...part }))
    setStatus("")
  }

  async function download() {
    const blob = await new Promise<Blob | null>((resolve) => canvas.current!.toBlob(resolve, "image/png"))
    if (!blob) {
      setStatus("The card couldn't be saved. Try again.")
      return
    }
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "christmas-card.png"
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
    setStatus("Saved as christmas-card.png.")
  }

  return (
    <section className="card-band" aria-labelledby="card-title">
      <div className="band-inner card-maker">
        <div className="grid content-start gap-5">
          <h2 id="card-title" className="title">
            Send a card
          </h2>
          <Field>
            <FieldLabel>Card design</FieldLabel>
            <SegmentedControl value={card.design} onValueChange={(value) => change({ design: value as CardDesign })}>
              <SegmentedControlIndicator />
              {designs.map((design) => (
                <SegmentedControlItem key={design.value} value={design.value}>
                  {design.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </Field>
          <Field>
            <FieldLabel>To</FieldLabel>
            <Input value={card.to} maxLength={30} onValueChange={(to) => change({ to })} />
          </Field>
          <Field>
            <FieldLabel>Message</FieldLabel>
            <Textarea rows={3} value={card.message} maxLength={140} onValueChange={(message) => change({ message })} />
          </Field>
          <Field>
            <FieldLabel>From</FieldLabel>
            <Input value={card.from} maxLength={30} onValueChange={(from) => change({ from })} />
          </Field>
          <div className="flex flex-wrap items-center gap-4">
            <Button className="pill" onClick={download}>
              Download card
            </Button>
            <p role="status">{status}</p>
          </div>
        </div>
        <canvas
          ref={canvas}
          width={width}
          height={height}
          role="img"
          aria-label={`Christmas card preview, ${card.design} design`}
          className="card-preview"
        />
      </div>
    </section>
  )
}

export { CardMaker }
