import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Copy, Plus } from 'lucide-react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import Inspector from './components/Inspector'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import { cv, email, experiences, github, lab, projects } from './portfolio'
import './App.css'

function Experiences() {
  return (
    <section className="wrap experiences" tabIndex={-1} id="experience">
      <h2>Expériences</h2>
      {experiences.map(({ company, period, role, detail }) => (
        <details key={company}>
          <summary>
            <strong>{company}</strong>
            <span>{role}</span>
            <span>{period}</span>
            <Plus aria-hidden="true" />
          </summary>
          <p>{detail}</p>
        </details>
      ))}
    </section>
  )
}

function Projects() {
  return (
    <section className="wrap projects" id="projects" tabIndex={-1}>
      <div className="projects-heading">
        <h2>Projets choisis</h2>
        <a href={lab} className="line-link">Les 18 projets du Lab <ArrowUpRight /></a>
      </div>
      <div id="sigl" className="gallery">
        {projects.map(({ image, slug, title, category, text }) =>
          <article key={slug}>
            <a href={lab + '/' + slug}>
              <img src={'/atelier/' + image + '.webp'} width="627" height="627" loading="lazy" alt="" />
              <div>
                <h3>{title} <ArrowUpRight /></h3>
                <span>{category}</span>
                <p>{text}</p>
              </div>
            </a>
          </article>)}
      </div>
    </section>
  )
}

function Contact() {
  const [notice, setNotice] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setNotice('Adresse copiée')
    } catch {
      setNotice('Sélectionnez l’adresse pour la copier.')
    }
  }

  return (
    <footer id="contact" className="wrap dark" tabIndex={-1}>
      <h2>Contact</h2>
      <div className="email">
        <a href={'mailto:' + email}>{email}</a>
        <button onClick={copyEmail} aria-label="Copier l’adresse e-mail"><Copy /></button>
      </div>
      <p role="status">{notice}</p>
      <div className="channels">
        <a href="https://www.linkedin.com/in/louis-bertrand222">LinkedIn <ArrowUpRight /></a>
        <a id="github" href={github}>GitHub <ArrowUpRight /></a>
        <a id="cv" href={cv} download>CV (PDF) <ArrowUpRight /></a>
      </div>
      <a className="back" href="#home">Retour en haut <ArrowUp /></a>
    </footer>
  )
}

function App() {
  const [studio, setStudio] = useState(false)
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  return (
    <div className={studio ? "studio" : undefined}>
      <a className="skip" href="#about">Aller au contenu</a>
      {studio && <Inspector close={() => setStudio(false)} />}
      <main>
        <Hero studio={studio} toggle={() => setStudio(!studio)} />
        <About />
        <div className="portfolio">
          {!reduced && <svg className="thread" aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <motion.path style={{ pathLength: scrollYProgress }} fill="none" vectorEffect="non-scaling-stroke"
              d="M820 -160 C840 0 90 -140 27 24 S-60 348 120 331 S980 226 979 391 S1105 750 806 732 S-20 624 23 890 S380 924 480 1250" />
          </svg>}
          <Experiences />
          <Projects />
          <Skills />
        </div>
      </main>
      <Contact />
    </div>
  )
}

export default App
