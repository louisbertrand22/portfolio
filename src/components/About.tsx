import { useState } from 'react'
import { Race, Run, Football } from './Sports'
import { ArrowUpRight } from 'lucide-react'
import Guitar from './Guitar'
import { passions } from '../portfolio'

export default function About() {
  const [active, setActive] = useState(0)
  const [replay, setReplay] = useState(0)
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
            <button key={name} onClick={() => { setActive(index); setReplay(n => n + 1) }} aria-pressed={index === active}>{name}</button>)}
        </div>
        <div className="passion-art">
          {active === 0 && <Guitar replay={replay} />}
          {active === 1 && <Race key={replay} />}
          {active === 2 && <Run />}
          {active === 3 && <Football key={replay} />}
        </div>
      </div>
    </section>
  )
}
