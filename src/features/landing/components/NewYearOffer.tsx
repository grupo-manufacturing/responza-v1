/* Seasonal New Year 2027 decoration. Delete this file and its imports when the campaign ends. */

const RAYS = Array.from({ length: 16 }, (_, index) => index * 22.5)

function Burst({ className, delay }: { readonly className: string; readonly delay: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={`firework absolute ${className}`} style={{ animationDelay: delay }}>
      {RAYS.map((angle, index) => (
        <g key={angle} transform={`rotate(${angle})`} stroke="currentColor" strokeLinecap="round">
          <line x1="0" y1="-18" x2="0" y2={index % 2 ? '-32' : '-42'} strokeWidth="1.6" />
          <circle cx="0" cy={index % 2 ? '-38' : '-48'} r="1.4" fill="currentColor" stroke="none" />
        </g>
      ))}
    </svg>
  )
}

export function Fireworks() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <Burst className="top-28 -left-6 h-28 w-28 text-festive sm:left-[8%] sm:h-44 sm:w-44" delay="0s" />
      <Burst className="top-32 -right-8 h-24 w-24 text-accent-violet sm:right-[9%] sm:h-36 sm:w-36" delay="-2s" />
      <Burst className="top-[26rem] left-[14%] hidden h-24 w-24 text-accent md:block" delay="-3.5s" />
      <Burst className="top-[22rem] right-[13%] hidden h-28 w-28 text-festive md:block" delay="-1s" />
    </div>
  )
}
