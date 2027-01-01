export type ChapterArtId =
  | 'prijsvraag'
  | 'tarieven'
  | 'opwekking'
  | 'gas-per-warmtenet'
  | 'biomassa'
  | 'vragen'

const ink = '#171A20'
const leaf = '#4CAF50'
const leafDark = '#388E3C'
const leafLight = '#A5D6A7'
const canvas = '#FFFFFF'
const surface = '#F7F9F7'
const heat = '#C9852A'
const heatSoft = '#F3D7A1'

export function ChapterArt({ id, label }: { id: ChapterArtId; label?: string }) {
  return (
    <div className="chapter-art" aria-hidden={label ? undefined : true}>
      <svg
        viewBox="0 0 360 96"
        width="360"
        height="96"
        focusable="false"
        role={label ? 'img' : undefined}
        aria-label={label}
      >
        <rect x="0" y="0" width="360" height="96" fill={surface} />
        {id === 'prijsvraag' ? <PriceArt /> : null}
        {id === 'tarieven' ? <TariffArt /> : null}
        {id === 'opwekking' ? <PlantArt /> : null}
        {id === 'gas-per-warmtenet' ? <FlameArt /> : null}
        {id === 'biomassa' ? <ChipsArt /> : null}
        {id === 'vragen' ? <FaqArt /> : null}
      </svg>
    </div>
  )
}

function PriceArt() {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 58h324" />

      <Tree x={30} canopy={16} />
      <Tree x={52} canopy={18} />
      <Tree x={74} canopy={15} />

      <ellipse cx="98" cy="54" rx="13" ry="5" fill={leaf} />
      <ellipse cx="93" cy="51" rx="5" ry="2.4" fill={leafLight} />
      <ellipse cx="104" cy="51" rx="4.5" ry="2.2" fill={leafLight} />

      <rect x="118" y="34" width="58" height="24" fill={leafLight} />
      <rect x="118" y="34" width="58" height="7" fill={leaf} />
      <rect x="126" y="44" width="10" height="8" fill={canvas} />
      <rect x="142" y="44" width="10" height="8" fill={canvas} />
      <rect x="160" y="46" width="10" height="12" fill={leafDark} />
      <rect x="166" y="16" width="10" height="18" rx="2" fill={leaf} />
      <rect x="163" y="13" width="16" height="5" rx="1.5" fill={leafDark} />
      <ellipse cx="174" cy="10" rx="7" ry="3.4" fill={leafLight} />
      <ellipse cx="186" cy="14" rx="5.5" ry="2.8" fill={leafLight} />

      <path d="M147 58v14h156" stroke={leaf} strokeWidth="5" />
      <path d="M156 72h138" stroke={heat} strokeWidth="1.8" strokeDasharray="7 6" />
      <path d="M188 68l8 4-8 4" fill={heat} stroke={heat} />
      <path d="M228 68l8 4-8 4" fill={heat} stroke={heat} />
      <path d="M268 68l8 4-8 4" fill={heat} stroke={heat} />
      <path d="M303 72v-14" stroke={leaf} strokeWidth="5" />

      <ellipse cx="316" cy="48" rx="34" ry="10" fill={heatSoft} stroke="none" />
      <RowHouse x={282} />
      <RowHouse x={304} />
      <RowHouse x={326} />
    </g>
  )
}

function Tree({ x, canopy }: { x: number; canopy: number }) {
  return (
    <g>
      <rect x={x - 2} y="46" width="4" height="12" fill={leafDark} />
      <polygon points={`${x},${58 - canopy - 12} ${x - canopy},${46} ${x + canopy},${46}`} fill={leaf} />
    </g>
  )
}

function RowHouse({ x }: { x: number }) {
  return (
    <g>
      <polygon points={`${x},36 ${x + 11},24 ${x + 22},36`} fill={leaf} />
      <rect x={x} y="36" width="22" height="22" fill={leafLight} />
      <rect x={x + 4} y="40" width="6" height="5" fill={canvas} />
      <rect x={x + 13} y="46" width="6" height="12" fill={leafDark} />
    </g>
  )
}

function TariffArt() {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 78h324" />
      <rect x="78" y="22" width="118" height="56" rx="6" fill={leafLight} />
      {[90, 106, 122, 138, 154, 170].map((x) => (
        <rect key={x} x={x} y="30" width="8" height="40" rx="3" fill={canvas} />
      ))}
      <rect x="70" y="40" width="10" height="8" rx="2" fill={leaf} />
      <rect x="194" y="40" width="10" height="8" rx="2" fill={leaf} />
      <rect x="226" y="28" width="58" height="42" rx="5" fill={canvas} />
      <path d="M236 40h38M236 50h28M236 60h22" stroke={leafDark} />
      <circle cx="292" cy="58" r="14" fill={leaf} />
      <circle cx="292" cy="58" r="7" fill={leafLight} />
    </g>
  )
}

function PlantArt() {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 78h324" />
      <rect x="78" y="40" width="150" height="38" fill={leafLight} />
      <rect x="78" y="40" width="150" height="10" fill={leaf} />
      <rect x="96" y="56" width="16" height="12" fill={canvas} />
      <rect x="122" y="56" width="16" height="12" fill={canvas} />
      <rect x="196" y="54" width="18" height="24" fill={leafDark} />
      <rect x="236" y="18" width="16" height="60" rx="3" fill={leaf} />
      <rect x="232" y="14" width="24" height="8" rx="2" fill={leafDark} />
      <ellipse cx="248" cy="10" rx="10" ry="5" fill={leafLight} />
      <ellipse cx="266" cy="16" rx="8" ry="4" fill={leafLight} />
      <ellipse cx="292" cy="70" rx="22" ry="8" fill={leaf} />
      <ellipse cx="286" cy="64" rx="8" ry="4" fill={leafLight} />
    </g>
  )
}

function FlameArt() {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 78h324" />
      <ellipse cx="180" cy="70" rx="54" ry="10" fill={leafLight} />
      <ellipse cx="180" cy="68" rx="28" ry="6" fill={canvas} />
      <path
        d="M180 18c10 16 22 24 22 38 0 12-10 20-22 20s-22-8-22-20c0-14 12-22 22-38z"
        fill={leaf}
      />
      <path
        d="M180 36c5 8 10 12 10 20 0 6-4 10-10 10s-10-4-10-10c0-8 5-12 10-20z"
        fill={leafLight}
      />
    </g>
  )
}

function ChipsArt() {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 78h324" />
      <path d="M78 78c8-28 36-40 70-40s62 12 74 40z" fill={leafLight} />
      <path d="M118 78c6-18 24-28 46-28s40 10 48 28z" fill={leaf} />
      <rect x="214" y="58" width="46" height="16" rx="8" fill={leaf} transform="rotate(-12 237 66)" />
      <circle cx="268" cy="66" r="12" fill={leafLight} />
      <circle cx="268" cy="66" r="5" fill={canvas} />
      <ellipse cx="132" cy="62" rx="7" ry="3" fill={canvas} transform="rotate(-20 132 62)" />
      <ellipse cx="156" cy="54" rx="7" ry="3" fill={canvas} transform="rotate(16 156 54)" />
      <ellipse cx="176" cy="64" rx="6" ry="3" fill={leafLight} transform="rotate(-8 176 64)" />
    </g>
  )
}

function FaqArt() {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 78h324" />
      <polygon points="62,36 128,14 194,36" fill={leaf} />
      <rect x="70" y="36" width="116" height="42" fill={leafLight} />
      <rect x="82" y="44" width="8" height="34" fill={canvas} />
      <rect x="104" y="44" width="8" height="34" fill={canvas} />
      <rect x="144" y="44" width="8" height="34" fill={canvas} />
      <rect x="166" y="44" width="8" height="34" fill={canvas} />
      <rect x="118" y="56" width="20" height="22" fill={leafDark} />
      <path
        d="M214 28h78a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10h-46l-14 12v-12h-18a10 10 0 0 1-10-10V38a10 10 0 0 1 10-10z"
        fill={canvas}
      />
      <path
        d="M246 40c0-6 5-10 11-10s11 4 11 9c0 6-6 7-8 11"
        stroke={leafDark}
        strokeWidth="2.4"
      />
      <circle cx="257" cy="60" r="2.2" fill={leafDark} stroke="none" />
    </g>
  )
}
