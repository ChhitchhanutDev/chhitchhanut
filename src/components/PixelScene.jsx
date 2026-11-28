import { memo } from 'react'

// A tiny procedurally drawn pixel landscape (sky, clouds, hills, tree, house, flowers).
// Everything is integer-aligned rects on a 160×60 grid so it stays crisp at any size.
// Always position: relative; to place it absolutely, wrap it in a positioned element.
// Colors here are sprite palette values, intentionally local to the artwork.

const W = 160
const H = 60

function hillColumns(base, amp, freq, phase, step = 2) {
  const cols = []
  for (let x = 0; x < W; x += step) {
    const h = Math.round(base + amp * Math.sin(x / freq + phase) + (amp / 3) * Math.sin(x / (freq / 2.3)))
    cols.push({ x, h })
  }
  return cols
}

const FAR_HILLS = hillColumns(20, 4, 14, 0.4)
const NEAR_HILLS = hillColumns(14, 3, 9, 2.1)

function Sprite({ rows, palette, x, y }) {
  const rects = []
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const c = palette[row[i]]
      if (c) rects.push(<rect key={`${i}-${j}`} x={x + i} y={y + j} width="1" height="1" fill={c} />)
    }
  })
  return <g>{rects}</g>
}

const INK = '#332D2B'

const TREE = [
  '..kkkkk..',
  '.kgggggk.',
  'kggGggggk',
  'kgggggGgk',
  'kgGgggggk',
  '.kgggGgk.',
  '..kkbkk..',
  '....b....',
  '....b....',
]
const TREE_PAL = { k: INK, g: '#8CC47E', G: '#B5DDA8', b: '#8A5A44' }

const HOUSE = [
  '.....kk.....',
  '....kppk....',
  '...kppppk...',
  '..kppppppk..',
  '.kppppppppk.',
  'kkkkkkkkkkkk',
  '.kwwwwwwwwk.',
  '.kwkkwwnnwk.',
  '.kwkywwnnwk.',
  '.kwwwwwnnwk.',
  '.kkkkkkkkkk.',
]
const HOUSE_PAL = { k: INK, p: '#F6A99A', w: '#FAF5EB', y: '#F2C94C', n: '#A9785A' }

const CLOUD = [
  '...kkkk.....',
  '..kwwwwk.kk.',
  '.kwwwwwwkwwk',
  'kwwwwwwwwwwk',
  '.kkkkkkkkkk.',
]
const CLOUD_PAL = { k: '#9FC3DD', w: '#FFFFFF' }

const FLOWERS = [
  [18, 'r'], [26, 'y'], [41, 'p'], [63, 'r'], [72, 'y'], [96, 'p'], [104, 'r'], [128, 'y'], [146, 'p'],
]
const FLOWER_COLORS = { r: '#F2A7A0', y: '#F2C94C', p: '#B9A3E3' }

function PixelScene({ className = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
        className="absolute inset-0 h-full w-full"
      >
        {/* stepped sky */}
        <rect width={W} height={H} fill="#C6E2F5" />
        <rect y="14" width={W} height="10" fill="#D3E9F7" />
        <rect y="24" width={W} height="10" fill="#E1F0F9" />
        <rect y="34" width={W} height="10" fill="#EEF6FA" />

        {/* sun */}
        <rect x="128" y="6" width="8" height="8" fill="#F9E8B2" />
        <rect x="127" y="7" width="10" height="6" fill="#F9E8B2" />
        <rect x="129" y="5" width="6" height="10" fill="#F9E8B2" />

        {/* far + near hills */}
        {FAR_HILLS.map(({ x, h }) => (
          <rect key={`f${x}`} x={x} y={H - h - 8} width="2" height={h + 8} fill="#CBE6C5" />
        ))}
        {NEAR_HILLS.map(({ x, h }) => (
          <rect key={`n${x}`} x={x} y={H - h} width="2" height={h} fill="#B2D9A8" />
        ))}

        {/* scenery */}
        <Sprite rows={TREE} palette={TREE_PAL} x={104} y={H - 21} />
        <Sprite rows={TREE} palette={TREE_PAL} x={146} y={H - 23} />
        <Sprite rows={HOUSE} palette={HOUSE_PAL} x={118} y={H - 22} />

        {/* ground */}
        <rect y={H - 12} width={W} height="12" fill="#9CCB8F" />
        <rect y={H - 12} width={W} height="1" fill="#7FB77E" />
        {Array.from({ length: W / 6 }, (_, i) => (
          <rect key={`g${i}`} x={i * 6 + ((i * 7) % 4)} y={H - 13} width="1" height="1" fill="#7FB77E" />
        ))}
        {FLOWERS.map(([x, c]) => (
          <g key={x}>
            <rect x={x} y={H - 9} width="1" height="2" fill="#5E9E5A" />
            <rect x={x} y={H - 10} width="1" height="1" fill={FLOWER_COLORS[c]} />
          </g>
        ))}
        {/* path */}
        <rect x="0" y={H - 5} width={W} height="2" fill="#E8D7AE" />
      </svg>

      {/* drifting clouds (HTML layer so they can animate independently) */}
      <svg
        viewBox="0 0 12 5"
        shapeRendering="crispEdges"
        className="animate-drift absolute top-[10%] left-0 w-[12%]"
      >
        <Sprite rows={CLOUD} palette={CLOUD_PAL} x={0} y={0} />
      </svg>
      <svg
        viewBox="0 0 12 5"
        shapeRendering="crispEdges"
        className="animate-drift-slow absolute top-[26%] left-0 w-[8%]"
        style={{ animationDelay: '-40s' }}
      >
        <Sprite rows={CLOUD} palette={CLOUD_PAL} x={0} y={0} />
      </svg>
    </div>
  )
}

export default memo(PixelScene)
