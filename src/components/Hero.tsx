import { useState } from 'react'
import BridgeScene from './BridgeScene'
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import { cv } from '../portfolio'
import Navigation from './Navigation'

// Points d’ancrage des six haubans dans le repère de la maquette.
const cables = [
  'M824 449L1071 139', 'M856 451L1083 144', 'M887 454L1094 150',
  'M918 457L1105 157', 'M949 460L1115 165', 'M981 463L1125 174',
]

function BridgeLights() {
  return (
    <svg className="tracing" viewBox="0 0 1440 810" fill="none" strokeLinecap="round">
      <g className="guides" stroke="currentColor">
        <circle cx="554" cy="228" r="185" pathLength="1" />
        <circle cx="951" cy="249" r="217" pathLength="1" />
        <path d="M393 257H1430M554 9V362M951 9V497" pathLength="1" />
      </g>
      <g className="tracks">
        <path pathLength="1" d="M598 812C818 581 1132 604 1129 524Q1127 472 824 449" />
        <path pathLength="1" d="M710 812C876 607 1159 602 1159 531Q1159 476 918 457" />
        <path pathLength="1" d="M824 812C922 638 1190 599 1190 536Q1190 485 981 463" />
      </g>
      {cables.map((d, index) => (
        <g className="string" key={d}>
          <path d={d} stroke="transparent" strokeWidth="18" pointerEvents="stroke" />
          <path className="pulse" d={d} pathLength="1" style={{ animationDelay: 1050 + index * 90 + 'ms' }} />
        </g>
      ))}
    </svg>
  )
}

export default function Hero({ studio, toggle }: { studio: boolean, toggle: () => void }) {
  const [paused, setPaused] = useState(false)
  const [normalPlan, setNormalPlan] = useState(false)
  const [studioPlan, setStudioPlan] = useState(true)
  const plan = studio ? studioPlan : normalPlan
  const setPlan = studio ? setStudioPlan : setNormalPlan
  return (
    <section id="home" tabIndex={-1} aria-label="Accueil" className={plan ? 'hero blueprint' : 'hero'}>
      <Navigation studio={studio} toggle={() => { setStudioPlan(true); toggle() }} />
      <div className="identity">
        <p className="eyebrow">EPITA SIGL <span>/</span> Promo 2027</p>
        <h1><span>Louis</span><br /><span>Bertrand</span></h1>
        <p className="position">Pilotage de projet &amp; architecture SI</p>
        <p className="internship">Stage de fin d’études signé chez <strong>Sopra Steria</strong><br />Chef de projet · Secteur public</p>
        <div className="actions">
          <a className="primary" href="#projects">Voir mes projets <ArrowDown /></a>
          <a className="line-link" href={cv} aria-label="Mon CV (PDF)">Mon CV <ArrowUpRight /></a>
        </div>
      </div>
      <div className="scene-controls" role="group" aria-label="Vue du pont">
        <div className="views">
          <button aria-pressed={!plan} onClick={() => setPlan(false)}>Maquette</button>
          <button aria-pressed={plan} onClick={() => setPlan(true)}>Plan</button>
        </div>
        {!plan && <button className="scene-toggle" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Reprendre l’animation du pont' : 'Mettre en pause l’animation du pont'}>
          {paused ? <Play /> : <Pause />}
        </button>}
      </div>
      <div className="structure" aria-hidden="true">
        <div className="bridge">
          <picture>
            <source media="(max-width:640px)" srcSet="/atelier/pont-960.webp" />
            <img src="/atelier/pont.webp" width="1672" height="941" alt="" />
          </picture>
          <BridgeScene cables={cables} paused={paused || plan} />
          <picture>
            <source media="(max-width:640px)" srcSet="/atelier/plan-960.webp" />
            <img className="drawing" src="/atelier/plan.webp" width="1672" height="941" alt="" />
          </picture>
          <BridgeLights />
        </div>
      </div>
    </section>
  )
}
