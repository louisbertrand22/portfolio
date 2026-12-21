import { useEffect, useRef, useState } from 'react'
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

const notes = ['Mi', 'La', 'Ré', 'Sol', 'Si', 'Mi']
const frequencies = [82.41, 110, 146.83, 196, 246.94, 329.63]

export default function Guitar({ replay }: { replay: number }) {
  const audio = useRef<AudioContext>()
  useEffect(() => () => { void audio.current?.close() }, [])
  const [picked, setPicked] = useState(-1)

  function pluck(index: number, delay = 0) {
    setPicked(index)
    setStrum(n => n + 1)
    if (!window.AudioContext) return
    const context = audio.current ??= new AudioContext()
    if (context.state === 'suspended') void context.resume()
    const time = context.currentTime + delay
    // Les harmoniques aiguës s’éteignent plus vite que la fondamentale.
    const harmonics = [.16, .08, .045, .023, .012]
    harmonics.forEach((volume, i) => {
      const tone = context.createOscillator()
      const envelope = context.createGain()
      tone.frequency.value = frequencies[index] * (i + 1)
      envelope.gain.setValueAtTime(0, time)
      envelope.gain.linearRampToValueAtTime(volume, time + .006)
      envelope.gain.exponentialRampToValueAtTime(.0001, time + 2.4 / (i + 1))
      tone.connect(envelope).connect(context.destination)
      tone.start(time)
      tone.stop(time + 2.5 / (i + 1))
    })
  }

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
        <svg key={replay + '-' + strum} aria-hidden="true"
          viewBox="0 0 1000 563" fill="none" strokeLinecap="round" stroke="#fff4ba">
          {[0, 1, 2].map(i =>
            <ellipse key={i} cx="643" cy="170" rx="26" ry="48" stroke="#ffac59"
              style={{ animationDelay: i * 220 + 'ms' }} />)}
          {strings.map((d, i) => picked !== -1 && picked !== i ? null : (
            <g key={d} style={{ animationDelay: (picked === -1 ? i * 105 : 0) + 'ms' }}>
              <path className="spark" d={d} pathLength="1" />
              <path className="vibration" d={d.split(' C')[0]} />
            </g>
          ))}
        </svg>
      )}
      <button className="strum" aria-label="Gratter les six cordes" onClick={() => {
        notes.forEach((_, i) => pluck(i, i * .105))
        setPicked(-1)
      }} />
      <div className="frets" role="group" aria-label="Jouer les six cordes de guitare">
        <span>Jouez une corde</span>
        {notes.map((note, i) =>
          <button key={i} onClick={() => pluck(i)} aria-label={`Jouer ${note}, corde ${6 - i}`}>
            <span style={{ height: 3 - i * .4 }} />{note}
          </button>)}
      </div>
    </div>
  )
}
