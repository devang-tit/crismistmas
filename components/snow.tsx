"use client"

import { useEffect, useRef } from "react"

type Piece = { x: number; y: number; size: number; speed: number; sway: number; color: string; paper: boolean }

const paper = ["#ffc94d", "#e2435b", "#8fd0bd", "#ffffff"]

function Snow({ party }: { party: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const partyRef = useRef(party)

  useEffect(() => {
    partyRef.current = party
  }, [party])

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context || matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    let last = 0
    let thrown = false
    let pieces: Piece[] = []

    function fit() {
      const ratio = Math.min(devicePixelRatio, 2)
      canvas!.width = canvas!.clientWidth * ratio
      canvas!.height = canvas!.clientHeight * ratio
      context!.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(130, Math.round(canvas!.clientWidth / 9))
      pieces = Array.from({ length: count }, () => ({
        x: Math.random() * canvas!.clientWidth,
        y: Math.random() * canvas!.clientHeight,
        size: 1 + Math.random() * 2.6,
        speed: 22 + Math.random() * 40,
        sway: Math.random() * 6,
        color: "#ffffff",
        paper: false,
      }))
    }

    function throwPaper() {
      for (let i = 0; i < 160; i++) {
        pieces.push({
          x: Math.random() * canvas!.clientWidth,
          y: -Math.random() * 500,
          size: 5 + Math.random() * 5,
          speed: 130 + Math.random() * 130,
          sway: Math.random() * 6,
          color: paper[i % paper.length],
          paper: true,
        })
      }
    }

    function step(now: number) {
      const seconds = Math.min((now - last) / 1000, 0.05)
      last = now
      const { clientWidth: w, clientHeight: h } = canvas!
      if (partyRef.current && !thrown) throwPaper()
      thrown = partyRef.current
      context!.clearRect(0, 0, w, h)
      pieces = pieces.filter((piece) => !piece.paper || piece.y < h + 20)
      for (const piece of pieces) {
        piece.y += piece.speed * seconds
        piece.x += Math.sin(now / 900 + piece.sway) * 14 * seconds
        if (!piece.paper && piece.y > h + 5) {
          piece.y = -5
          piece.x = Math.random() * w
        }
        context!.fillStyle = piece.color
        if (piece.paper) {
          const turn = Math.abs(Math.sin(now / 160 + piece.sway))
          context!.fillRect(piece.x, piece.y, piece.size, piece.size * 1.6 * turn + 1)
        } else {
          context!.beginPath()
          context!.arc(piece.x, piece.y, piece.size, 0, Math.PI * 2)
          context!.fill()
        }
      }
      frame = requestAnimationFrame(step)
    }

    const resize = new ResizeObserver(fit)
    resize.observe(canvas)
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        last = performance.now()
        frame = requestAnimationFrame(step)
      }
    })
    visible.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visible.disconnect()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="snow" />
}

export { Snow }
