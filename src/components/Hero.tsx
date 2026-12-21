import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { cv } from '../portfolio'
import Navigation from './Navigation'

export default function Hero() {
  const [plan, setPlan] = useState(false)
  return (
    <section id="home" tabIndex={-1} aria-label="Accueil" className={plan ? 'hero blueprint' : 'hero'}>
      <Navigation />
      <div className="identity">
        <p className="eyebrow">EPITA SIGL <span>/</span> Promo 2027</p>
        <h1>Louis<br />Bertrand</h1>
        <p className="position">Pilotage de projet &amp; architecture SI</p>
        <p className="internship">Stage de fin d’études signé chez <strong>Sopra Steria</strong><br />Chef de projet · Secteur public</p>
        <div className="actions">
          <a className="primary" href="#projects">Voir mes projets <ArrowDown /></a>
          <a className="line-link" href={cv} aria-label="Mon CV (PDF)">Mon CV <ArrowUpRight /></a>
        </div>
      </div>
      <div className="views" role="group" aria-label="Vue du pont">
        <button aria-pressed={!plan} onClick={() => setPlan(false)}>Maquette</button>
        <button aria-pressed={plan} onClick={() => setPlan(true)}>Plan</button>
      </div>
      <div className="structure" aria-hidden="true">
        <picture>
          <source media="(max-width:640px)" srcSet="/atelier/pont-960.webp" />
          <img src="/atelier/pont.webp" width="1672" height="941" alt="" />
        </picture>
        <picture>
          <source media="(max-width:640px)" srcSet="/atelier/plan-960.webp" />
          <img className="drawing" src="/atelier/plan.webp" width="1672" height="941" alt="" />
        </picture>
        <svg className="tracing" viewBox="0 0 1672 941" preserveAspectRatio="none">
          <g stroke="currentColor" fill="none" strokeWidth="2">
            {Array.from({ length: 6 }, (_, i) =>
              <path pathLength="1" key={i} style={{ animationDelay: (i * 85) + 'ms' }}
                d={`M${510+i*81} 956 Q${608+i*72} 822 ${1060+i*52} 697 Q${1430+i*65} 579 ${958+i*36} ${520+i*4} L${1230+i*15} ${145+i*8}`} />)}
          </g>
        </svg>
      </div>
    </section>
  )
}
