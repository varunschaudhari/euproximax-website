import { motion } from 'framer-motion'
import { BadgeCheck, Check } from 'lucide-react'

/** Builds a simple spur-gear outline (trapezoid teeth) as an SVG path. */
function gearPath(cx: number, cy: number, teeth: number, rOuter: number, rRoot: number, offset = 0) {
  const step = (Math.PI * 2) / teeth
  const pt = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a = offset + i * step
    d += `${i === 0 ? 'M' : 'L'}${pt(rRoot, a)} L${pt(rOuter, a + step * 0.16)} L${pt(rOuter, a + step * 0.44)} L${pt(rRoot, a + step * 0.6)} `
  }
  return d + 'Z'
}

// Gear A (16 teeth) meshes with gear B (10 teeth): pitch radii in the same ratio.
const A = { cx: 150, cy: 158, teeth: 16, pitch: 74 }
const B = { cx: 150 + 74 + 46, cy: 158, teeth: 10, pitch: 46 }
const gearA = gearPath(A.cx, A.cy, A.teeth, A.pitch + 6, A.pitch - 6, -(2 * Math.PI / A.teeth) * 0.3)
const gearB = gearPath(B.cx, B.cy, B.teeth, B.pitch + 6, B.pitch - 6, Math.PI - (2 * Math.PI / B.teeth) * 0.8)

const draw = (delay: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration: 1.8, delay, ease: 'easeInOut' }, opacity: { duration: 0.2, delay } },
})

/**
 * Hero illustration: a patent-drawing sheet ("FIG. 1") of a gear train with
 * reference numerals, plus two status chips that hint at the filing process.
 * Purely decorative.
 */
export default function PatentFigure() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden>
      {/* Back sheet */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-[2.5deg] rounded-xl border border-line bg-paper-deep" />

      {/* Drawing sheet */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-xl border border-line bg-white p-4 shadow-paper sm:p-5"
      >
        <div className="rounded-md border border-primary/15 px-4 pb-4 pt-3">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-registry text-muted">
            <span>Sheet 1 of 3</span>
            <span className="text-primary">Fig. 1</span>
          </div>

          <svg viewBox="0 0 400 300" className="mt-2 w-full text-primary" fill="none" stroke="currentColor">
            {/* Centre lines */}
            <g strokeWidth="0.75" strokeDasharray="10 3 2 3" className="opacity-40">
              <line x1="40" y1={A.cy} x2="360" y2={A.cy} />
              <line x1={A.cx} y1="60" x2={A.cx} y2="256" />
              <line x1={B.cx} y1="96" x2={B.cx} y2="220" />
            </g>

            {/* Gear A */}
            <g className="origin-center [transform-box:fill-box] motion-safe:animate-gear-a">
              <motion.path d={gearA} strokeWidth="1.4" fill="#fff" {...draw(0.2)} />
              <motion.circle cx={A.cx} cy={A.cy} r="46" strokeWidth="1" {...draw(0.6)} />
              <motion.circle cx={A.cx} cy={A.cy} r="18" strokeWidth="1.4" {...draw(0.8)} />
              <circle cx={A.cx} cy={A.cy} r="7" strokeWidth="1.2" />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const a = (i * Math.PI) / 3
                return <circle key={i} cx={A.cx + 32 * Math.cos(a)} cy={A.cy + 32 * Math.sin(a)} r="6" strokeWidth="1" />
              })}
            </g>

            {/* Gear B — turns the other way at the gear ratio */}
            <g className="origin-center [transform-box:fill-box] motion-safe:animate-gear-b">
              <motion.path d={gearB} strokeWidth="1.4" fill="#fff" {...draw(0.5)} />
              <motion.circle cx={B.cx} cy={B.cy} r="14" strokeWidth="1.4" {...draw(0.9)} />
              <circle cx={B.cx} cy={B.cy} r="5" strokeWidth="1.2" />
            </g>

            {/* Reference numerals with leader lines */}
            <g strokeWidth="0.9" className="text-ink">
              <path d="M78 70 Q 92 84 98 100" />
              <path d="M140 266 Q 146 236 152 196" />
              <path d="M322 84 Q 304 98 296 116" />
              <path d="M352 220 Q 320 196 276 164" />
            </g>
            <g fill="currentColor" stroke="none" className="font-mono text-[13px] text-ink">
              <text x="62" y="66">10</text>
              <text x="132" y="284">12</text>
              <text x="326" y="80">14</text>
              <text x="352" y="236">16</text>
            </g>
          </svg>

          <div className="mt-1 flex items-end justify-between border-t border-line pt-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-registry text-muted">Complete specification</p>
              <p className="mt-1 font-serif text-base text-ink">Gear train assembly</p>
            </div>
            <p className="font-mono text-[10px] text-muted">Illustrative</p>
          </div>
        </div>
      </motion.div>

      {/* Status chip: search */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute -left-4 top-[44%] hidden items-center gap-3 rounded-lg border border-line bg-white/95 px-4 py-3 shadow-medium backdrop-blur sm:flex lg:-left-10"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success-50 text-success-600">
          <Check size={15} strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-xs font-semibold text-ink">Prior-art search</p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Complete</p>
        </div>
      </motion.div>

      {/* Status chip: filed (brass seal) */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute -bottom-6 -right-2 hidden items-center gap-3 rounded-lg border border-line bg-white/95 px-4 py-3 shadow-medium backdrop-blur sm:flex lg:-right-8"
      >
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 text-white ring-4 ring-accent-100">
          <BadgeCheck size={18} strokeWidth={2} />
        </span>
        <div>
          <p className="text-xs font-semibold text-ink">Application filed</p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Priority date secured</p>
        </div>
      </motion.div>
    </div>
  )
}
