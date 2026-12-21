import { useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// Les cordes de l’illustration se prolongent en six trajectoires sur la piste.
// Chaque ligne suit un virage, la ligne droite puis le retour sous la voiture.
const strings = [
  'M627 166 L893 255 C1020 298 1008 345 911 349 C674 361 433 364 442 440 C451 535 756 560 1010 525',
  'M627 174 L891 261 C1009 301 1000 342 904 346 C666 358 415 360 426 437 C437 537 777 553 1010 512',
  'M627 182 L888 267 C997 305 988 339 898 343 C656 355 398 356 407 435 C419 537 787 550 1010 499',
  'M627 190 L885 272 C984 307 977 336 891 340 C648 351 377 353 387 433 C400 536 801 544 1010 487',
  'M629 198 L881 277 C967 307 961 333 882 337 C638 348 357 349 366 430 C379 536 797 539 1010 474',
  'M635 205 L878 283 C944 307 922 329 871 333 C606 352 326 339 330 430 C334 525 765 538 1010 460',
]

export default function Guitar({ racing, replay }: { racing: boolean, replay: number }) {
  const frame = useRef<HTMLDivElement>(null)
  const visible = useInView(frame, { amount: .35 })
  const reduced = useReducedMotion()
  const [loaded, setLoaded] = useState(false)
  const [strum, setStrum] = useState(0)

  return (
    <div ref={frame} className="instrument">
      <picture>
        <source media="(max-width:640px)" srcSet="/atelier/passions-960.webp" />
        <img src="/atelier/passions.webp" alt="" width="1672" height="941" loading="lazy"
          onLoad={() => setLoaded(true)} />
      </picture>
      {loaded && visible && !reduced && (
        <svg key={replay + '-' + strum} className={racing ? 'race' : 'chord'}
          viewBox="0 0 1000 563" fill="none" strokeLinecap="round" stroke="#fff4ba">
          {!racing && [0, 1, 2].map(i =>
            <ellipse key={i} cx="643" cy="170" rx="26" ry="48" stroke="#ffac59"
              style={{ animationDelay: i * 220 + 'ms' }} />)}
          {strings.map((d, i) => (
            <g key={d} style={{ animationDelay: i * (racing ? 45 : 105) + 'ms' }}>
              <path className="spark" d={d} pathLength="1" />
              {!racing && <path className="vibration" d={d.split(' C')[0]} />}
            </g>
          ))}
          <rect x="310" width="690" height="563" stroke="none" fill="transparent"
            onClick={() => setStrum(n => n + 1)} />
        </svg>
      )}
    </div>
  )
}
