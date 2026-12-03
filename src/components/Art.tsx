/** Custom line illustrations, one per capability. Colours come from CSS. */
const frame = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Wrap({ children }: { children: React.ReactNode }) {
  return <svg className="art" viewBox="0 0 240 170" role="img" aria-hidden focusable="false">{children}</svg>
}

export function ArtSoftware() {
  return (
    <Wrap>
      <rect x="22" y="22" width="196" height="126" rx="14" {...frame} />
      <path d="M22 46h196" {...frame} />
      <circle cx="38" cy="34" r="3" fill="currentColor" /><circle cx="50" cy="34" r="3" fill="currentColor" opacity=".5" /><circle cx="62" cy="34" r="3" fill="currentColor" opacity=".25" />
      <path className="art-line" d="M42 70h46M54 88h70M54 106h38M42 124h58" {...frame} />
      <path d="M150 74l-14 14 14 14M176 74l14 14-14 14" {...frame} stroke="var(--p-hi)" />
      <rect className="art-blink" x="106" y="118" width="8" height="12" fill="var(--p-hi)" />
    </Wrap>
  )
}
export function ArtWebsite() {
  return (
    <Wrap>
      <rect x="20" y="20" width="200" height="130" rx="12" {...frame} />
      <path d="M20 42h200" {...frame} />
      <rect x="34" y="56" width="104" height="48" rx="8" fill="var(--p)" opacity=".25" stroke="var(--p-hi)" strokeWidth="1.5" />
      <path d="M44 72h60M44 84h38" {...frame} />
      <rect x="150" y="56" width="56" height="48" rx="8" {...frame} />
      <path d="M34 120h48M92 120h48M150 120h56M34 134h30M92 134h30" {...frame} opacity=".6" />
      <circle className="art-pulse" cx="196" cy="31" r="3.5" fill="var(--p-hi)" />
    </Wrap>
  )
}
export function ArtWebApp() {
  return (
    <Wrap>
      <rect x="18" y="20" width="204" height="130" rx="12" {...frame} />
      <path d="M62 20v130" {...frame} />
      <path d="M30 44h20M30 62h20M30 80h20" {...frame} opacity=".6" />
      <rect className="art-bar" x="78" y="96" width="16" height="40" rx="3" fill="var(--p)" opacity=".5" />
      <rect className="art-bar art-bar--2" x="102" y="78" width="16" height="58" rx="3" fill="var(--p)" opacity=".7" />
      <rect className="art-bar art-bar--3" x="126" y="62" width="16" height="74" rx="3" fill="var(--p-hi)" />
      <rect x="156" y="40" width="52" height="30" rx="6" {...frame} />
      <path d="M164 52h22M164 60h34" {...frame} opacity=".6" />
    </Wrap>
  )
}
export function ArtAI() {
  const l1 = [40, 85, 130], l2 = [30, 63, 97, 130], l3 = [55, 105]
  return (
    <Wrap>
      {l1.flatMap((a) => l2.map((b) => <path key={`a${a}-${b}`} d={`M50 ${a}L120 ${b}`} {...frame} opacity=".3" />))}
      {l2.flatMap((a) => l3.map((b) => <path key={`b${a}-${b}`} d={`M120 ${a}L190 ${b}`} {...frame} opacity=".3" />))}
      <path className="art-flow" d="M50 85L120 63L190 105" {...frame} stroke="var(--p-hi)" strokeWidth="2" />
      {l1.map((y) => <circle key={y} cx="50" cy={y} r="7" fill="var(--ink2)" stroke="currentColor" strokeWidth="1.5" />)}
      {l2.map((y) => <circle key={y} cx="120" cy={y} r="7" fill="var(--ink2)" stroke="currentColor" strokeWidth="1.5" />)}
      {l3.map((y) => <circle key={y} cx="190" cy={y} r="8" fill="var(--p)" stroke="var(--p-hi)" strokeWidth="1.5" />)}
    </Wrap>
  )
}
export function ArtIoT() {
  const nodes = [[40, 40], [200, 36], [38, 128], [204, 130], [120, 22]]
  return (
    <Wrap>
      {nodes.map(([x, y]) => <path key={`${x}${y}`} d={`M120 85L${x} ${y}`} {...frame} opacity=".35" strokeDasharray="3 5" />)}
      {[22, 40, 58].map((r, i) => <circle key={r} className="art-ring" style={{ animationDelay: `${i * 0.6}s` }} cx="120" cy="85" r={r} {...frame} stroke="var(--p-hi)" />)}
      <circle cx="120" cy="85" r="12" fill="var(--p)" stroke="var(--p-hi)" strokeWidth="1.5" />
      {nodes.map(([x, y]) => <rect key={`r${x}${y}`} x={x - 8} y={y - 8} width="16" height="16" rx="4" fill="var(--ink2)" stroke="currentColor" strokeWidth="1.5" />)}
    </Wrap>
  )
}
export function ArtIT() {
  return (
    <Wrap>
      {[26, 66, 106].map((y, i) => (
        <g key={y}>
          <rect x="34" y={y} width="172" height="32" rx="8" {...frame} />
          <path d={`M48 ${y + 16}h60`} {...frame} opacity=".5" />
          <circle className="art-pulse" style={{ animationDelay: `${i * 0.5}s` }} cx="184" cy={y + 16} r="4" fill="var(--p-hi)" />
          <circle cx="168" cy={y + 16} r="4" fill="currentColor" opacity=".4" />
        </g>
      ))}
      <path d="M120 58v8M120 98v8" {...frame} stroke="var(--p-hi)" />
    </Wrap>
  )
}
export function ArtResearch() {
  return (
    <Wrap>
      <g className="art-spin" style={{ transformOrigin: '120px 85px' }}>
        <ellipse cx="120" cy="85" rx="78" ry="28" {...frame} />
        <ellipse cx="120" cy="85" rx="78" ry="28" {...frame} transform="rotate(60 120 85)" />
        <ellipse cx="120" cy="85" rx="78" ry="28" {...frame} transform="rotate(120 120 85)" />
        <circle cx="198" cy="85" r="5" fill="var(--p-hi)" />
      </g>
      <circle cx="120" cy="85" r="10" fill="var(--p)" stroke="var(--p-hi)" strokeWidth="1.5" />
    </Wrap>
  )
}

export const artById: Record<string, () => React.JSX.Element> = {
  software: ArtSoftware, websites: ArtWebsite, webapps: ArtWebApp, ai: ArtAI, iot: ArtIoT, it: ArtIT, research: ArtResearch,
}
