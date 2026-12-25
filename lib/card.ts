type CardDesign = "tree" | "baubles" | "village"
type Card = { design: CardDesign; to: string; message: string; from: string }

const width = 1200
const height = 840
const colors = { pine: "#0e3b3a", berry: "#b3223a", amber: "#ffc94d", snow: "#f5f9f8", mint: "#8fd0bd" }
const looks: Record<CardDesign, { background: string; text: string }> = {
  tree: { background: colors.berry, text: colors.snow },
  baubles: { background: colors.amber, text: "#0c2b30" },
  village: { background: colors.pine, text: colors.snow },
}

function wrapLines(text: string, fits: (line: string) => boolean) {
  const lines: string[] = []
  for (const paragraph of text.split("\n")) {
    let line = ""
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      let rest = word
      const joined = line ? `${line} ${rest}` : rest
      if (fits(joined)) {
        line = joined
        continue
      }
      if (line) lines.push(line)
      while (!fits(rest) && rest.length > 1) {
        let end = rest.length - 1
        while (end > 1 && !fits(rest.slice(0, end))) end--
        lines.push(rest.slice(0, end))
        rest = rest.slice(end)
      }
      line = rest
    }
    if (line) lines.push(line)
  }
  return lines
}

function polygon(c: CanvasRenderingContext2D, color: string, points: number[]) {
  c.fillStyle = color
  c.beginPath()
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.fill()
}

function dot(c: CanvasRenderingContext2D, color: string, x: number, y: number, r: number) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fill()
}

function star(c: CanvasRenderingContext2D, color: string, x: number, y: number, r: number) {
  const points: number[] = []
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2
    const reach = i % 2 ? r * 0.45 : r
    points.push(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach)
  }
  polygon(c, color, points)
}

function scatter(seed: number) {
  const value = Math.sin(seed * 12.9898 + 4.1) * 43758.5453
  return value - Math.floor(value)
}

function snow(c: CanvasRenderingContext2D) {
  for (let i = 0; i < 60; i++) {
    dot(c, "rgb(255 255 255 / 0.55)", scatter(i) * width, scatter(i + 500) * height, 3 + (i % 4))
  }
}

const pictures: Record<CardDesign, (c: CanvasRenderingContext2D) => void> = {
  tree(c) {
    snow(c)
    dot(c, colors.snow, 930, 1130, 440)
    c.fillStyle = "#5d2b1c"
    c.fillRect(905, 640, 50, 90)
    polygon(c, colors.pine, [930, 380, 1130, 670, 730, 670])
    polygon(c, "#14504d", [930, 270, 1090, 510, 770, 510])
    polygon(c, "#1b6460", [930, 170, 1050, 360, 810, 360])
    star(c, colors.amber, 930, 160, 48)
    const lights = [900, 300, 965, 335, 850, 440, 930, 460, 1010, 440, 820, 600, 900, 620, 980, 590, 1055, 620]
    for (let i = 0; i < lights.length; i += 2) {
      dot(c, [colors.amber, colors.snow, "#ff8a7a"][(i / 2) % 3], lights[i], lights[i + 1], 14)
    }
  },
  baubles(c) {
    const hung: [number, number, number, string, string][] = [
      [790, 330, 85, colors.berry, colors.snow],
      [950, 560, 120, colors.pine, colors.mint],
      [1095, 270, 75, colors.snow, colors.berry],
    ]
    for (const [x, y, r, color, band] of hung) {
      c.fillStyle = "#0c2b30"
      c.fillRect(x - 2, 0, 4, y - r)
      c.fillRect(x - 14, y - r - 18, 28, 24)
      dot(c, color, x, y, r)
      c.save()
      c.beginPath()
      c.arc(x, y, r, 0, Math.PI * 2)
      c.clip()
      c.fillStyle = band
      c.fillRect(x - r, y - r * 0.2, r * 2, r * 0.4)
      c.restore()
      for (let i = -2; i <= 2; i++) dot(c, color, x + i * r * 0.36, y, r * 0.09)
    }
  },
  village(c) {
    snow(c)
    dot(c, colors.amber, 1010, 190, 70)
    const houses: [number, number, number, string][] = [
      [690, 170, 200, colors.berry],
      [850, 150, 310, "#d9573f"],
      [990, 180, 230, "#8f1a2e"],
    ]
    for (const [x, w, h, color] of houses) {
      const top = 740 - h
      c.fillStyle = color
      c.fillRect(x, top, w, h)
      polygon(c, colors.snow, [x - 16, top + 6, x + w / 2, top - 80, x + w + 16, top + 6])
      c.fillStyle = colors.amber
      for (let y = top + 40; y < 660; y += 80) {
        c.fillRect(x + w * 0.2, y, 34, 44)
        c.fillRect(x + w * 0.8 - 34, y, 34, 44)
      }
    }
    c.fillStyle = colors.snow
    c.beginPath()
    c.ellipse(860, 850, 700, 135, 0, 0, Math.PI * 2)
    c.fill()
  },
}

function paintCard(c: CanvasRenderingContext2D, card: Card, display: string, body: string) {
  const look = looks[card.design]
  c.fillStyle = look.background
  c.fillRect(0, 0, width, height)
  pictures[card.design](c)

  c.fillStyle = look.text
  c.textBaseline = "alphabetic"
  c.font = `92px ${display}`
  c.fillText("Merry", 72, 150)
  c.fillText("Christmas", 72, 240)

  const parts = [card.to && `Dear ${card.to},`, card.message, card.from && `From ${card.from}`]
  const fits = (line: string) => c.measureText(line).width <= 520
  for (let size = 34; size > 0; size -= 2) {
    c.font = `600 ${size}px ${body}`
    const lead = size * 1.35
    const blocks = parts.map((part) => wrapLines(part, fits)).filter((lines) => lines.length)
    const tall = blocks.flat().length * lead + blocks.length * 12
    if (tall > 480 && size > 8) continue
    let y = 330
    for (const lines of blocks) {
      for (const line of lines) {
        c.fillText(line, 72, y)
        y += lead
      }
      y += 12
    }
    break
  }
}

export { height, paintCard, width, wrapLines }
export type { Card, CardDesign }
