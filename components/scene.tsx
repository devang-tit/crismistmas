import type { ReactNode } from "react"
import type { RoomId } from "@/lib/content"

const red = "#c22a41"
const pine = "#14605a"
const ink = "#10282c"
const snow = "#ffffff"
const wood = "#8a4b2a"
const carrot = "#f07a24"

const desk = <path d="M0 74h120v16H0z" fill={wood} />

const scenes: Record<RoomId, ReactNode> = {
  meeting: (
    <>
      <path d="M8 14h56v40H8z" fill={snow} />
      <path d="M14 24l14 6 12 4 18 14" fill="none" stroke={red} strokeWidth="3.5" />
      <circle cx="90" cy="68" r="21" fill={snow} />
      <circle cx="90" cy="38" r="14" fill={snow} />
      <path d="M78 27h24v-4H78zM82 23V9h16v14z" fill={ink} />
      <path d="M88 40l-15 4 15 2z" fill={carrot} />
      <circle cx="86" cy="35" r="1.8" fill={ink} />
      <circle cx="95" cy="35" r="1.8" fill={ink} />
      <path d="M77 49h26v6H77z" fill={red} />
      <path d="M71 60L56 46" stroke={wood} strokeWidth="3" />
    </>
  ),
  it: (
    <>
      <path d="M44 26c-8-2-14-8-14-20M36 17l-12-2M76 26c8-2 14-8 14-20M84 17l12-2" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M42 34l-16-6 8 14zM78 34l16-6-8 14z" fill="#a8623a" />
      <path d="M40 40a20 20 0 0140 0v14a20 20 0 01-40 0z" fill="#a8623a" />
      <circle cx="52" cy="40" r="3" fill={ink} />
      <circle cx="68" cy="40" r="3" fill={ink} />
      <circle cx="60" cy="52" r="7" fill={red} />
      {desk}
      <path d="M38 56h44v20H38z" fill={ink} />
      <circle cx="60" cy="66" r="3" fill={snow} />
    </>
  ),
  finance: (
    <>
      {desk}
      <path d="M12 46h36v28H12z" fill={red} />
      <path d="M27 46h6v28h-6zM12 57h36v5H12z" fill={snow} />
      <path d="M18 26h24v20H18z" fill={pine} />
      <path d="M28 26h4v20h-4zM30 26c-10-12-14 0 0 0 14 0 10-12 0 0z" fill={snow} />
      <path d="M66 24h36v50H66z" fill={ink} />
      <path d="M71 29h26v11H71z" fill="#9be0c9" />
      <path d="M71 46h6v6h-6zM81 46h6v6h-6zM91 46h6v6h-6zM71 57h6v6h-6zM81 57h6v6h-6z" fill={snow} />
      <path d="M91 57h6v13h-6z" fill={red} />
    </>
  ),
  kitchen: (
    <>
      {desk}
      <path d="M46 22c-6-6 6-8 0-16M60 22c-6-6 6-8 0-16M74 22c-6-6 6-8 0-16" fill="none" stroke={snow} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M80 42h10a10 10 0 010 20H80" fill="none" stroke={red} strokeWidth="6" />
      <path d="M36 34h48v32a8 8 0 01-8 8H44a8 8 0 01-8-8z" fill={red} />
      <path d="M42 28h12v9H42zM56 26h12v11H56zM70 29h9v8h-9z" fill={snow} />
      <path d="M50 52l5 5 5-5 5 5 5-5" fill="none" stroke={snow} strokeWidth="3" />
      <path d="M10 68h20v6H10z" fill={snow} />
      <circle cx="20" cy="60" r="8" fill="#c98544" />
    </>
  ),
  hr: (
    <>
      <path d="M8 18h104" stroke={wood} strokeWidth="6" />
      {[20, 52, 84].map((x, i) => (
        <g key={x} fill={[red, pine, red][i]}>
          <path d={`M${x} 28h18v30l-2 8a8 8 0 01-8 6h-12a7 7 0 010-14l4-2z`} />
          <path d={`M${x - 2} 22h22v10h-22z`} fill={snow} />
        </g>
      ))}
    </>
  ),
  design: (
    <>
      {desk}
      <path d="M55 62h10v12H55z" fill={wood} />
      <path d="M60 8l16 22H66l18 18H74l16 18H30l16-18H36l18-18H44z" fill={pine} />
      <circle cx="60" cy="9" r="5" fill={red} />
      <circle cx="54" cy="34" r="3.5" fill={snow} />
      <circle cx="68" cy="44" r="3.5" fill={red} />
      <circle cx="48" cy="57" r="3.5" fill={red} />
      <circle cx="72" cy="59" r="3.5" fill={snow} />
      <path d="M96 58h14l-2 16H98z" fill={ink} />
      <path d="M100 58l-3-16M104 58V38M107 58l4-14" stroke={red} strokeWidth="3" />
    </>
  ),
  post: (
    <>
      {desk}
      <path d="M8 44h34v30H8z" fill={pine} />
      <path d="M44 36h38v38H44z" fill={red} />
      <path d="M84 50h28v24H84z" fill={ink} />
      <path d="M22 22h28v22H22z" fill={snow} />
      <path d="M56 12h24v24H56z" fill={pine} />
      <path d="M22 44h5v30h-5zM60 36h6v38h-6zM95 50h5v24h-5zM66 12h4v24h-4z" fill="#ffe3a0" />
      <path d="M34 22h4v22h-4z" fill={red} />
    </>
  ),
  sales: (
    <>
      <path d="M60 4v10" stroke={ink} strokeWidth="4" />
      <path d="M60 12c22 0 20 28 28 44H32c8-16 6-44 28-44z" fill={red} />
      <path d="M27 56h66v8H27z" fill={ink} />
      <circle cx="60" cy="70" r="7" fill={ink} />
      <path d="M18 24c-6 8-6 18 0 26M102 24c6 8 6 18 0 26" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M58 14c-8-10-20-4-18 2 6 4 12 2 18-2zM62 14c8-10 20-4 18 2-6 4-12 2-18-2z" fill={pine} />
    </>
  ),
  legal: (
    <>
      <path d="M22 12h54v64H22z" fill={snow} />
      <path d="M16 8h66v9H16zM16 73h66v9H16z" fill={wood} />
      <path d="M30 28h38M30 37h38M30 46h24" stroke={ink} strokeWidth="3" />
      <circle cx="62" cy="59" r="8" fill={red} />
      <path d="M100 82V34a10 10 0 00-20 0" fill="none" stroke={red} strokeWidth="9" />
      <path d="M100 82V34a10 10 0 00-20 0" fill="none" stroke={snow} strokeWidth="9" strokeDasharray="7 7" />
    </>
  ),
  print: (
    <>
      {desk}
      <path d="M38 10h44v26H38z" fill={snow} />
      <path d="M24 34h72v32H24z" fill={ink} />
      <circle cx="86" cy="43" r="3" fill="#9be0c9" />
      <path d="M36 52h48v24H36z" fill={snow} />
      <path d="M60 56v16M53 60l14 8M67 60l-14 8" stroke={pine} strokeWidth="2.5" />
      <path d="M14 14v12M9 17l10 6M19 17L9 23M104 12v12M99 15l10 6M109 15l-10 6" stroke={snow} strokeWidth="2.5" />
    </>
  ),
  quiet: (
    <>
      <path d="M8 58h104v20H8z" fill={pine} />
      <path d="M4 44h14v36H4zM102 44h14v36h-14z" fill="#0e4843" />
      <path d="M36 58c0-22 48-24 54 0z" fill={ink} />
      <path d="M88 56c14 2 12-14 4-14" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <circle cx="42" cy="48" r="12" fill={ink} />
      <path d="M32 42l-1-12 10 6z" fill={ink} />
      <path d="M36 48q3 3 6 0M44 48q3 3 6 0" fill="none" stroke={snow} strokeWidth="1.8" />
      <path d="M36 38c0-14 14-16 22-6l-6 8z" fill={red} />
      <circle cx="59" cy="33" r="4" fill={snow} />
      <path d="M72 24h9l-9 9h9M88 8h12L88 20h12" fill="none" stroke={ink} strokeWidth="2.5" />
    </>
  ),
  boss: (
    <>
      <path d="M34 20h52v56H34z" fill={ink} />
      <path d="M36 76c0-24 48-24 48 0z" fill={red} />
      <circle cx="60" cy="40" r="15" fill="#f2c09a" />
      <path d="M44 42c4 6 8 2 16 4 8-2 12 2 16-4 2 14-6 24-16 24S42 56 44 42z" fill={snow} />
      <circle cx="54" cy="38" r="2" fill={ink} />
      <circle cx="66" cy="38" r="2" fill={ink} />
      <circle cx="60" cy="44" r="3" fill={red} />
      <path d="M44 30c2-20 30-24 38-4l-6 6z" fill={red} />
      <path d="M42 28h36v7H42z" fill={snow} />
      <circle cx="84" cy="28" r="5" fill={snow} />
      {desk}
      <path d="M12 60h20v14H12z" fill={snow} />
      <path d="M16 66h12" stroke={ink} strokeWidth="2.5" />
    </>
  ),
}

function Scene({ room, fit = "slice" }: { room: RoomId; fit?: "slice" | "meet" }) {
  return (
    <svg viewBox="0 0 120 90" preserveAspectRatio={fit === "meet" ? "xMidYMid meet" : "xMidYMax slice"} aria-hidden="true" className="scene">
      {scenes[room]}
    </svg>
  )
}

export { Scene }
