import { useRef } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowDownRight, ArrowUpRight, Menu, DraftingCompass, X } from 'lucide-react'
import { cv, lab } from '../portfolio'

const sections = [
  ['home', 'Accueil'], ['about', 'À propos'], ['hobbies', 'Passions'],
  ['experience', 'Expériences'], ['projects', 'Projets'], ['skills', 'Compétences'], ['contact', 'Contact'],
]

export default function Navigation({ studio, toggle }: { studio: boolean, toggle: () => void }) {
  const destination = useRef<string | null>(null)
  return (
    <header className="topbar">
      <a href="#home" aria-label="Louis Bertrand · Accueil">
        <img className="logo" src="/favicon.svg" width="64" height="64" alt="" />
      </a>
      <button className="studio-switch" aria-pressed={studio} onClick={toggle}>
        <DraftingCompass /> Coulisses
      </button>
      <a className="lab-link" href={lab}>Le Lab <ArrowUpRight /></a>
      <Dialog.Root>
        <Dialog.Trigger className="menu-button">Menu <Menu /></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="shade" />
          <Dialog.Content className="drawer" aria-describedby={undefined}
            onCloseAutoFocus={event => {
              if (!destination.current) return
              event.preventDefault()
              document.getElementById(destination.current)?.focus({ preventScroll: true })
              destination.current = null
            }}>
            <Dialog.Title className="eyebrow">Navigation</Dialog.Title>
            <Dialog.Close className="close" aria-label="Fermer le menu"><X /></Dialog.Close>
            <nav aria-label="Sections">
              {sections.map(([id, title]) => (
                <Dialog.Close key={id} asChild>
                  <a href={'#' + id} onClick={() => { destination.current = id }}>{title}<ArrowDownRight /></a>
                </Dialog.Close>
              ))}
            </nav>
            <div className="flex flex-wrap gap-8">
              <a href={lab}>Le Lab <ArrowUpRight /></a>
              <a href={cv}>Mon CV (PDF) <ArrowUpRight /></a>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  )
}
