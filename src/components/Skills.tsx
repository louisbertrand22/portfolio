const skills = [
  { title: 'Pilotage', text: 'Analyse des besoins, gestion des risques, budget et conduite du changement.' },
  { title: 'Architecture SI', text: 'Cartographie des applications, schéma directeur et continuité d’activité.' },
  { title: 'Cloud & DevOps', text: 'AWS, OpenStack, Kubernetes, Terraform, Argo CD et Cilium.' },
]

function Diagram({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 160 110" stroke="currentColor" fill="none" aria-hidden="true">
      <path d="M0 55h160M80 0v110" strokeDasharray="3 3" opacity=".55" />
      {index === 0 && <>
        <circle cx="80" cy="55" r="44" /><circle cx="80" cy="55" r="29" />
        <path fill="var(--copper)" d="M80 11a44 44 0 0 1 0 88V84a29 29 0 0 0 0-58Z" />
        <path d="M80 0v110M21 55h118" />
      </>}
      {index === 1 && <>
        <path strokeDasharray="3 3" d="M20 30v50M140 30v50M80 3v104" />
        {['#d2733d','#287c79','#75b6b0'].map((fill,i) => <path key={fill} fill={fill} fillOpacity=".72"
          transform={`translate(0 ${-i*24})`} d="M20 79l60-25 60 25-60 25Z" />)}
      </>}
      {index === 2 && <>
        <circle cx="80" cy="44" r="38" fill="#95bdb5" fillOpacity=".6" />
        <circle cx="43" cy="65" r="26" />
        <circle cx="116" cy="60" r="31" />
        <path d="M85 60a31 31 0 0 1 62 0Z" fill="#d2733d" />
        <path d="M5 91h150M43 32v71M116 22v82M21 103l117-80" strokeWidth=".6" />
      </>}
    </svg>
  )
}

export default function Skills() {
  return (
    <section className="wrap skills" tabIndex={-1} id="skills">
      <h2>Compétences</h2>
      <div className="skill-list">
        {skills.map(({ title, text }, index) => (
          <article key={title}>
            <Diagram index={index} />
            <div><h3>{title}</h3><p>{text}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
