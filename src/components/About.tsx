import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { passions } from '../portfolio'

function Pitch() {
  const reduced = useReducedMotion()
  return (
    <svg viewBox="0 0 760 510" fill="none" stroke="#f4eee6" aria-hidden="true">
      <g transform="rotate(-20 380 255)">
        <path strokeDasharray="3 7" d="M0 255h760M380 0v510" />
        {Array.from({ length: 6 }, (_, index) =>
          <motion.rect key={index} x={78 - index * 10} y={105 - index * 10}
            width={604 + index * 20} height={300 + index * 20} rx={150 + index * 10}
            stroke="#ff965c" strokeWidth="2" initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }} transition={{ duration: 1, delay: index * 0.06 }} />)}
        <g strokeWidth="2">
          <path d="M210 144h340v222H210zM380 144v222M210 199h54v112h-54m340 0h-54V199h54" />
          <circle cx="380" cy="255" r="44" />
          <circle cx="380" cy="255" r="5" fill="#ff965c" />
        </g>
      </g>
    </svg>
  )
}

export default function About() {
  const [active, setActive] = useState(0)
  const passion = passions[active]
  return (
    <section id="about" tabIndex={-1} className="about dark">
      <div className="profile wrap">
        <img src="/atelier/louis.webp" width="550" height="734" loading="lazy" alt="Portrait de Louis Bertrand" />
        <div>
          <h2>À propos</h2>
          <blockquote>«&nbsp;La technique n’a de valeur que lorsqu’elle sert une vision globale.&nbsp;»</blockquote>
          <p id="education">Étudiant ingénieur à l’EPITA en majeure Systèmes d’information et génie logiciel (SIGL), j’aime passer d’une question métier à un choix technique. Chez Quanteam, cela voulait dire comprendre les demandes adressées aux RH, puis développer et déployer un assistant pour y répondre.</p>
        </div>
      </div>
      <div id="hobbies" tabIndex={-1} className="passions">
        <div className="passion-art" aria-hidden="true">
          {active < 2 ? <picture>
            <source media="(max-width:640px)" srcSet="/atelier/passions-960.webp" />
            <img src="/atelier/passions.webp" alt="" width="1672" height="941" loading="lazy" />
          </picture> : <Pitch />}
        </div>
        <div className="passion-copy">
          <p className="eyebrow">Hors du travail</p>
          <div aria-live="polite" aria-atomic="true">
            <h3 key={passion.title}>{passion.title}</h3>
            <p>{passion.text}</p>
            {passion.link && <a className="line-link" href={passion.url}>{passion.link} <ArrowUpRight /></a>}
          </div>
        </div>
        <div className="choices" role="group" aria-label="Mes passions">
          {passions.map(({ name }, index) =>
            <button key={name} onClick={() => setActive(index)} aria-pressed={index === active}>{name}</button>)}
        </div>
      </div>
    </section>
  )
}
