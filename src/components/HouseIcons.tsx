import type { HouseTypeId } from '../figures.ts'

const ink = '#171A20'
const leaf = '#4CAF50'
const leafDark = '#388E3C'
const leafLight = '#A5D6A7'
const canvas = '#FFFFFF'
const muted = '#C5CDC6'
const mutedRoof = '#9AA39B'

export function HouseIcon({ type }: { type: HouseTypeId }) {
  return (
    <svg
      className="house-icon"
      viewBox="0 0 96 64"
      width="96"
      height="64"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 54h84" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
      {type === 'flat' ? <FlatIcon /> : null}
      {type === 'terrace' ? <RowIcon active={[false, true, false]} /> : null}
      {type === 'corner' ? <RowIcon active={[false, false, true]} yard /> : null}
      {type === 'semi' ? <SemiIcon /> : null}
      {type === 'detached' ? <DetachedIcon /> : null}
    </svg>
  )
}

function FlatIcon() {
  return (
    <g>
      <rect x="28" y="8" width="40" height="46" fill={leafLight} stroke={ink} strokeWidth="1.5" />
      <rect x="28" y="8" width="40" height="6" fill={leaf} />
      <Window x={34} y={18} />
      <Window x={50} y={18} />
      <Window x={34} y={30} />
      <Window x={50} y={30} />
      <Window x={34} y={42} />
      <rect x="50" y="42" width="8" height="12" fill={leafDark} />
    </g>
  )
}

function RowIcon({ active, yard = false }: { active: [boolean, boolean, boolean]; yard?: boolean }) {
  return (
    <g>
      <HouseUnit x={10} active={active[0]} />
      <HouseUnit x={36} active={active[1]} />
      <HouseUnit x={62} active={active[2]} />
      {yard ? <rect x="86" y="46" width="6" height="8" fill={leaf} /> : null}
    </g>
  )
}

function SemiIcon() {
  return (
    <g>
      <HouseUnit x={22} active />
      <HouseUnit x={48} active />
    </g>
  )
}

function DetachedIcon() {
  return (
    <g>
      <HouseUnit x={34} active wide />
      <rect x="18" y="46" width="8" height="8" fill={leaf} />
      <rect x="70" y="46" width="8" height="8" fill={leaf} />
    </g>
  )
}

function HouseUnit({
  x,
  active,
  wide = false,
}: {
  x: number
  active: boolean
  wide?: boolean
}) {
  const width = wide ? 28 : 24
  const fill = active ? leafLight : muted
  const roof = active ? leaf : mutedRoof
  const door = active ? leafDark : '#8A918B'
  return (
    <g>
      <polygon
        points={`${x - 2},28 ${x + width / 2},12 ${x + width + 2},28`}
        fill={roof}
        stroke={ink}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect x={x} y="28" width={width} height="26" fill={fill} stroke={ink} strokeWidth="1.4" />
      <Window x={x + 4} y={33} />
      <rect x={x + width - 12} y="40" width="7" height="14" fill={door} />
    </g>
  )
}

function Window({ x, y }: { x: number; y: number }) {
  return <rect x={x} y={y} width="8" height="7" fill={canvas} stroke={ink} strokeWidth="1" />
}
