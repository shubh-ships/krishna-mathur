// The Kumaon scene behind the sculptures: snow peaks, green hills with deodar
// forest, a red hill carrying Aipan dots, a lake with sailing boats, and a
// grassy bank with ferns and buransh (rhododendron) in flower.
const W = 1440
const line = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')
const wave = (base, a, b, p) => {
  const pts = []
  for (let x = -40; x <= W + 40; x += 20) pts.push([x, Math.round(base - a * Math.sin(x / 210 + p) - b * Math.sin(x / 83 + p * 2.3))])
  return pts
}
const fill = (pts, floor = 640) => `${line(pts)}L${W + 40} ${floor}L-40 ${floor}Z`

const far = wave(330, 34, 12, 0.6)
const mid = wave(392, 44, 14, 2.7)
const near = wave(462, 40, 10, 4.6)
const peaks = [[-40, 330], [90, 214], [160, 262], [286, 150], [372, 232], [440, 196], [560, 290], [690, 176], [770, 236], [880, 118], [985, 226], [1060, 184], [1190, 280], [1310, 170], [1400, 240], [1480, 200]]
const shade = [[286, 150, 372, 232, 330, 340], [690, 176, 770, 236, 740, 340], [880, 118, 985, 226, 930, 340], [90, 214, 160, 262, 128, 340], [1310, 170, 1400, 240, 1352, 340], [1060, 184, 1190, 280, 1105, 340]]

const Tree = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-4 0H4V-20H-4Z" fill="#120d08" />
    <path d="M0 -150C-10 -118 -18 -104 -26 -98L-12 -100C-20 -78 -30 -66 -40 -58L-18 -62C-28 -38 -40 -24 -52 -14Q0 -2 52 -14C40 -24 28 -38 18 -62L40 -58C30 -66 20 -78 12 -100L26 -98C18 -104 10 -118 0 -150Z" fill="#1d3b2c" />
    <path d="M0 -150C10 -118 18 -104 26 -98L12 -100C20 -78 30 -66 40 -58L18 -62C28 -38 40 -24 52 -14Q26 -6 4 -6C12 -50 8 -100 0 -150Z" fill="#132a20" />
  </g>
)
// height of a ridge at any x, so trees stand on it
const at = (pts, x) => pts[Math.max(0, Math.min(pts.length - 1, Math.round((x + 40) / 20)))][1]
const vary = (i) => ((i * 37) % 17) / 17 // steady "random" from 0 to 1
const forest = (pts, step, size, drop, skip) =>
  Array.from({ length: Math.ceil(W / step) + 1 }, (_, i) => ({ x: i * step + vary(i) * step * 0.7, s: size * (0.7 + vary(i + 5) * 0.6), i }))
    .filter(({ i }) => i % skip !== 0)
    .map(({ x, s, i }) => ({ x, y: at(pts, x) + drop + vary(i + 9) * drop, s }))

const Fern = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#6f9a4a" strokeWidth="5" strokeLinecap="round">
    {[-62, -34, -8, 20, 48, 70].map((a, i) => (
      <g key={a} transform={`rotate(${a})`} stroke={i % 2 ? '#8ab057' : '#5d8a45'}>
        <path d="M0 0Q4 -34 0 -70" strokeWidth="3" />
        {[14, 25, 36, 47, 57].map((h, k) => <path key={h} d={`M1 ${-h}l${-15 + k * 2} -8M1 ${-h}l${15 - k * 2} -8`} />)}
      </g>
    ))}
  </g>
)
const Buransh = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-62 6C-78 -24 -52 -46 -36 -42C-30 -74 8 -80 20 -58C44 -66 66 -40 54 -22C74 -14 68 6 60 6Z" fill="#2f5b36" />
    <path d="M-20 6C-30 -20 -4 -38 12 -28C30 -42 56 -26 54 -22C74 -14 68 6 60 6Z" fill="#234a2d" />
    {[[-38, -24], [-10, -52], [22, -38], [44, -12], [4, -16]].map(([a, b]) => (
      <g key={a} transform={`translate(${a} ${b})`}>
        {[0, 72, 144, 216, 288].map((t) => <ellipse key={t} cy="-7" rx="5.5" ry="8" transform={`rotate(${t})`} fill="#d3222f" />)}
        <circle r="3.2" fill="#ffd9a0" />
      </g>
    ))}
  </g>
)
const Boat = ({ x, y, s, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="drift">
    <path d="M2 -8V-74C34 -58 40 -30 38 -8Z" fill={c} /><path d="M-3 -8V-62C-22 -44 -28 -24 -28 -8Z" fill="#fff6e2" />
    <path d="M-40 -5H46C40 9 30 12 20 12H-16C-28 12 -36 6 -40 -5Z" fill="#4a1512" />
    <path d="M-30 20H36" stroke="#fff6e2" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
  </g></g>
)

export default function Landscape() {
  return (
    <svg className="absolute inset-x-0 bottom-0 h-full w-full overflow-visible" viewBox={`0 0 ${W} 640`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="lake" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#4d97a0" /><stop offset="1" stopColor="#14505e" /></linearGradient>
        <clipPath id="hill"><path d={fill(near)} /></clipPath>
      </defs>
      <circle className="rise" cx="772" cy="190" r="72" fill="#d18f33" />
      <path d={fill(peaks)} fill="#fffaf0" />
      {shade.map(([a, b, c, d, e, f], i) => <path key={i} d={`M${a} ${b}L${c} ${d}L${c + 60} 350L${e} ${f}L${(a + e) / 2 - 14} ${(b + f) / 2}Z`} fill="#c9d3cf" />)}
      <path d={fill(far)} fill="#a8b981" />
      {forest(far, 34, 0.2, 9, 4).map((t) => <Tree key={t.x} {...t} />)}
      <path d={fill(mid)} fill="#5f8448" />
      <path d={line(mid)} transform="translate(0 26)" fill="none" stroke="#7fa35a" strokeWidth="5" />
      <path d={line(mid)} transform="translate(0 46)" fill="none" stroke="#7fa35a" strokeWidth="5" />
      {forest(mid, 46, 0.42, 12, 5).map((t) => <Tree key={t.x} {...t} />)}
      <path d={fill(near)} fill="#9b1c1c" />
      <g clipPath="url(#hill)" fill="none" stroke="#fff6e2" strokeLinecap="round">
        <path d={line(near)} strokeWidth="5" transform="translate(0 12)" />
        <path d={line(near)} strokeWidth="6" strokeDasharray="0 17" transform="translate(0 27)" />
        <path d={line(near)} strokeWidth="15" strokeDasharray="3 13" strokeLinecap="butt" transform="translate(0 45)" />
        <path d={line(near)} strokeWidth="3" transform="translate(0 60)" />
      </g>
      <path d="M-40 540Q340 520 720 532T1480 526V640H-40Z" fill="url(#lake)" />
      <path d="M120 566H260M420 582H520M700 560H860M1010 584H1130M1240 562H1330" stroke="#fff6e2" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
      <Boat x={250} y={556} s={0.8} c="#d99a2b" /><Boat x={655} y={546} s={0.62} c="#fff6e2" /><Boat x={1175} y={556} s={0.85} c="#d99a2b" />
      {[[18, 618, 1.25], [84, 628, 0.9], [1424, 620, 1.3], [1352, 630, 0.95]].map(([x, y, s]) => <Tree key={x} {...{ x, y, s }} />)}
      <path d="M-40 588Q300 570 720 586T1480 578V660H-40Z" fill="#3f6b3a" />
      <path d={Array.from({ length: 96 }, (_, i) => { const x = i * 15 + vary(i) * 8; const h = 12 + vary(i + 3) * 16; return `M${x} 592q${2 + vary(i) * 5} ${-h / 2} ${vary(i + 7) * 12 - 6} ${-h}` }).join('')} fill="none" stroke="#7fa64f" strokeWidth="3" strokeLinecap="round" />
      {[[150, 0.72], [340, 0.6], [545, 0.74], [905, 0.72], [1090, 0.62], [1270, 0.74]].map(([x, s]) => <Buransh key={x} x={x} y={612} s={s} />)}
      {[[240, 0.7], [452, 0.62], [632, 0.72], [742, 0.8], [830, 0.6], [1000, 0.7], [1180, 0.72], [1350, 0.66]].map(([x, s]) => <Fern key={x} x={x} y={616} s={s} />)}
      <path d="M-40 614Q300 604 720 612T1480 608V660H-40Z" fill="#22170f" />
    </svg>
  )
}
