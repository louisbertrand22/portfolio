import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'

const circuit = 'M280 355 H105 Q34 355 62 292 L164 95 Q180 66 213 66 H508 Q605 66 553 130 L493 189 Q465 222 506 222 H604 C710 222 700 355 618 355 H558 Q528 355 509 325 L434 205 C400 148 360 170 345 228 L324 320 Q315 355 280 355 Z'

export function Race() {
  const reduced = useReducedMotion()
  const stops = ['translate(280 355) rotate(180)', 'translate(310 66)', 'translate(556 222)', 'translate(642 351) rotate(160)']
  const [stop, setStop] = useState(0)
  const lap = useRef<SVGAnimateMotionElement>(null)
  useEffect(() => { lap.current?.beginElement() }, [reduced])
  return (
    <button className="sports" onClick={() => reduced ? setStop(i => (i + 1) % stops.length) : lap.current?.beginElement()}>
      <svg viewBox="0 0 740 430" fill="none" aria-hidden="true">
        <path d={circuit} stroke="#85c3bd" strokeWidth="38" />
        <path d={circuit} stroke="#00383c" strokeWidth="34" />
        <path d={circuit} stroke="#baddd9" strokeDasharray="9 10" />
        <path d="M75 263L146 125M294 44H510M571 377H623" stroke="#ff955d" strokeWidth="6" strokeDasharray="12 5" />
        <path d="M280 334v42" stroke="white" strokeWidth="6" strokeDasharray="6" />
        <g transform={reduced ? stops[stop] : undefined}>
          {!reduced && <animateMotion ref={lap} path={circuit} rotate="auto" dur="4.7s" begin="indefinite" fill="freeze" />}
          <path stroke="#071a1b" strokeWidth="10" d="M-15 -11h12m-12 22h12M9 -11h10M9 11h10" />
          <path fill="#ff7836" d="M-22 -14h6v10l13 -5h11l3 5 10 2v-11h5v26h-5V2L11 4 8 9H-3l-13 -5v10h-6Z" />
          <ellipse rx="6" ry="4" fill="white" />
        </g>
      </svg>
      <span>{reduced ? 'Avancer au prochain repère' : '↻ Relancer un tour'}</span>
    </button>
  )
}

const route = 'M113 313L72 224 155 189 132 129 277 69 307 143 416 99 Q470 78 500 141L538 221 628 183 667 269 487 344 461 284 300 352 256 248 113 313'

export function Run() {
  const map = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: map, offset: ['start end', 'center center'] })
  return (
    <div className="sports" ref={map}>
      <svg viewBox="0 0 740 430" fill="none" aria-hidden="true">
        <defs>
          <pattern id="streets" width="79" height="51" patternUnits="userSpaceOnUse" patternTransform="rotate(-23)">
            <rect width="72" height="44" rx="4" fill="#134147" stroke="#366365" />
            <path d="M36 0v44" stroke="#366365" />
          </pattern>
        </defs>
        <rect x="14" y="12" width="712" height="405" rx="12" fill="url(#streets)" />
        <path d="M34 396 C118 370 196 389 253 312 S304 196 442 169 S549 91 700 29" stroke="#357980" strokeWidth="25" />
        <path d={route} stroke="white" strokeDasharray="5 6" strokeWidth="3" />
        <motion.path d={route} stroke="#ff955d" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"
          style={{ pathLength: reduced ? 1 : scrollYProgress }} />
        <circle cx="113" cy="313" r="13" fill="#00383c" stroke="white" strokeWidth="5" />
      </svg>
      <span>Parcours fictif{!reduced && ' · Tracé au défilement'}</span>
    </div>
  )
}

export function Football() {
  const ball = useRef<SVGGElement>(null)
  const frame = useRef(0)
  const position = useRef({ x: 370, y: 215 })
  const reduced = useReducedMotion()
  useEffect(() => () => cancelAnimationFrame(frame.current), [reduced])

  function kick(x: number, y: number) {
    cancelAnimationFrame(frame.current)
    const p = position.current
    let vx = (x - p.x) * 4
    let vy = (y - p.y) * 4
    let last = performance.now()
    function step(now: number) {
      const dt = Math.max(0, Math.min(.04, (now - last) / 1000))
      last = now
      p.x += vx * dt
      p.y += vy * dt
      if (p.x < 52 || p.x > 688) vx *= -.72
      if (p.y < 48 || p.y > 382) vy *= -.72
      p.x = Math.min(688, Math.max(52, reduced ? x : p.x))
      p.y = Math.min(382, Math.max(48, reduced ? y : p.y))
      ball.current?.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${p.x * 2})`)
      vx *= Math.exp(-2.2 * dt)
      vy *= Math.exp(-2.2 * dt)
      if (!reduced && Math.hypot(vx, vy) > 4) frame.current = requestAnimationFrame(step)
    }
    step(last)
  }

  return (
    <button className="sports"
      onClick={event => {
        const matrix = event.currentTarget.querySelector('svg')?.getScreenCTM()
        if (!event.detail || !matrix || !(event.target as Element).closest('svg')) {
          kick(position.current.x >= 370 ? 40 : 700, 215)
          return
        }
        const target = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
        kick(target.x, target.y)
      }}>
      <svg viewBox="0 0 740 430" fill="none" stroke="#96c7bd" strokeWidth="3" aria-hidden="true">
        <path fill="#094348" d="M30 26h680v378H30z" />
        <path d="M370 26v378M30 104h118v222H30m680 0H592V104h118M30 160H76v110H30m680 0h-46V160h46" />
        <circle cx="370" cy="215" r="57" />
        <path stroke="#ff955d" strokeWidth="6" d="M30 174H9v82h21m680 0h21v-82h-21" />
        <g ref={ball} transform="translate(370 215)" stroke="#002327">
          <circle r="23" fill="white" />
          <path fill="#002327" d="M0 -10l10 7-4 12H-6L-10 -3ZM0 -10V-22M10 -3l11 -5M6 9l8 9M-6 9l-8 9M-10 -3l-11 -5" />
        </g>
      </svg>
      <span>Visez le terrain ou tirez avec Entrée</span>
    </button>
  )
}
