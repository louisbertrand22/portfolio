import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'

const sheets = [
  ['#home', 'Accueil', 'Canvas 2D · SVG', 'Le pont superpose deux images WebP. Les haubans sont dessinés en SVG. En vue Maquette, un canevas anime les oiseaux et les reflets à 30 images par seconde.'],
  ['.profile', 'Portrait', 'CSS Grid', 'La grille réserve une colonne au portrait et laisse la citation respirer. Sur petit écran, le texte vient épouser le contour de la photo.'],
  ['#hobbies', 'Passions', 'Web Audio · SVG', 'Chaque corde superpose cinq harmoniques. La monoplace suit une courbe SVG et le parcours se dessine avec Framer Motion. Sur le terrain, chaque rebond ralentit le ballon.'],
  ['#experience', 'Expériences', 'HTML natif', 'Les éléments details et summary gèrent l’ouverture des fiches et les commandes au clavier directement dans le navigateur.'],
  ['#projects', 'Projets', 'CSS Grid · WebP', 'La galerie passe de quatre colonnes à deux, puis à une. Les illustrations se chargent à l’approche de la section.'],
  ['#skills', 'Compétences', 'SVG', 'Chaque schéma est composé de formes géométriques dans un repère de 160 × 110 unités. Les traits restent nets à toutes les tailles.'],
  ['#contact', 'Contact', 'API Presse-papiers', 'Le bouton de copie utilise le presse-papiers du navigateur. Si l’accès est refusé, un message propose la sélection manuelle.'],
]

export default function Inspector({ close }: { close: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const [view, setView] = useState({ index: 0, size: '' })
  useEffect(() => {
    const sections = sheets.map(([selector]) => document.querySelector(selector)!)
    function measure() {
      const boxes = sections.map(section => section.getBoundingClientRect())
      const index = boxes[boxes.length - 1].bottom <= innerHeight + 1 ? boxes.length - 1 : boxes.reduce((last, box, i) => box.top <= innerHeight * .45 ? i : last, 0)
      const { width, height } = boxes[index]
      const size = `${Math.round(width)} × ${Math.round(height)} px`
      setView(old => old.index === index && old.size === size ? old : { index, size })
    }
    const observer = new ResizeObserver(measure)
    sections.forEach(section => observer.observe(section))
    window.addEventListener('scroll', measure, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', measure)
    }
  }, [])

  const [, title, tech, note] = sheets[view.index]
  return (
    <aside className="inspector" aria-label="Coulisses du site"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
      }}
      onKeyDown={event => { if (event.key === 'Escape') setExpanded(false) }}>
      <button aria-expanded={expanded} aria-controls="annotation" onClick={() => setExpanded(!expanded)}>
        <Plus /> 0{view.index + 1} / {title} <span>{tech}</span>
      </button>
      <span className="dimension">{view.size}</span>
      <button onClick={close} aria-label="Quitter les coulisses"><X /></button>
      <div id="annotation" hidden={!expanded}>
        <strong>{tech}</strong> · {note}
      </div>
    </aside>
  )
}
