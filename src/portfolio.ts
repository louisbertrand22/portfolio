export const lab = 'https://lab.louis-bertrand.fr/fr/work'
export const cv = '/cv-louis-bertrand.pdf'
export const email = 'louisbert91@gmail.com'
export const github = 'https://github.com/louisbertrand22'

export const experiences = [
  {
    company: 'Sopra Steria',
    role: 'Chef de projet · Secteur public',
    period: 'Stage de fin d’études signé',
    detail: 'J’ai signé mon stage de fin d’études chez Sopra Steria. Je rejoindrai les équipes qui accompagnent le secteur public en tant que chef de projet.',
  },
  {
    company: 'Éducation nationale',
    role: 'Responsable sécurité infrastructure',
    period: 'Fév. 2026 – Janv. 2027',
    detail: 'En parallèle de mes études, je travaille à temps partiel sur la sécurité des déploiements. Avec Cilium, les flux réseau sont bloqués par défaut et chaque équipe définit les accès nécessaires à son application. J’ai aussi intégré Argo CD et Renovate sur quatre dépôts pour suivre les mises à jour en continu.',
  },
  {
    company: 'Quanteam',
    role: 'Développeur full stack',
    period: 'Sept. 2025 – Janv. 2026',
    detail: 'Pendant mon stage, j’ai conçu et déployé Leonard-AI, un assistant interne pour plus de 200 collaborateurs. Il répond aux demandes récurrentes adressées aux équipes RH, paie et commerciales. J’ai développé les API avec FastAPI et Django et mis en place l’environnement Kubernetes.',
  },
]

export const projects = [
  {
    image: 'sirh', slug: 'hris-transformation', title: 'Transformation SIRH', category: 'Pilotage · EPITA',
    text: 'J’ai piloté une équipe de six étudiants pour proposer une stratégie RH sur trois ans, de l’analyse des besoins à la présentation du budget à la DSI.',
  },
  {
    image: 'signal', slug: 'signal', title: 'Signal', category: 'Veille stratégique',
    text: 'Pour les comités de direction, chaque fiche résume une annonce technologique, ses conséquences et le point à vérifier avant de décider.',
  },
  {
    image: 'cloud', slug: 'cloud-native-platform', title: 'Plateforme cloud', category: 'Infrastructure · EPITA',
    text: 'Notre équipe a conçu un portail qui permet aux développeurs de déployer un projet et de suivre ses coûts. Premier déploiement sur AWS EKS avec Terraform.',
  },
  {
    image: 'kipquiz', slug: 'kipquiz', title: 'KipQuiz', category: 'Révision espacée',
    text: 'J’ai conçu une application de révision sur le web et sur mobile. Les cartes à revoir reviennent plus ou moins souvent selon les réponses.',
  },
]

export const passions = [
  {
    name: 'Guitare', title: 'Du manche à la piste',
    text: 'Près de dix ans de guitare au conservatoire, et la musique fait toujours partie de mon quotidien. Le week-end, je suis aussi les stratégies de course en Formule 1.',
  },
  {
    name: 'Formule 1', title: 'Dans la soufflerie',
    text: 'Je suis les Grands Prix et l’équipe Red Bull Racing. Avec AeroLab, j’ai exploré un autre aspect de la course, en simulant l’écoulement de l’air autour d’un aileron.',
    link: 'Explorer AeroLab', url: github + '/f1-aero-wind-tunnel',
  },
  {
    name: 'Course à pied', title: 'À mon rythme',
    text: 'Je cours régulièrement pour me vider la tête. C’est aussi une façon de garder le rythme entre les cours et les projets.',
  },
  {
    name: 'Football', title: 'Sur le terrain',
    text: 'Je joue régulièrement entre amis. J’ai aussi emmené le football dans mes projets avec FootySim, un simulateur de championnat.',
    link: 'Découvrir FootySim', url: github + '/FootySim',
  },
]
