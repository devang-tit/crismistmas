const bulbs = [
  [100, 50], [86, 72], [112, 76], [98, 96], [76, 108], [124, 110],
  [104, 126], [66, 146], [90, 150], [116, 152], [138, 146], [100, 168],
]

function RoofTree({ lit }: { lit: number }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="roof-tree" data-full={lit >= bulbs.length || undefined}>
      <path d="M92 176h16v24H92z" fill="#6b3520" />
      <path d="M100 100l58 80H42z" fill="#17695f" />
      <path d="M100 62l46 68H54z" fill="#1d7d71" />
      <path d="M100 26l34 56H66z" fill="#249484" />
      <path d="M100 4l5 13 14 1-11 9 4 13-12-8-12 8 4-13-11-9 14-1z" className="tree-star" />
      {bulbs.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className="bulb" data-on={i < lit || undefined} />
      ))}
    </svg>
  )
}

export { RoofTree }
