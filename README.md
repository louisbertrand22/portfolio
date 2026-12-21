# Portfolio de Louis Bertrand

[Portfolio](https://louis-bertrand.fr/) · [Catalogue du Lab](https://lab.louis-bertrand.fr/fr/work)

Le site présente mon parcours à l’EPITA, mes expériences, mes projets et mes passions. Les vues **Maquette** et **Plan** proposent deux illustrations du même pont. Le contenu est accessible sans attendre la fin des animations.

## Développement

Le projet utilise React 18, TypeScript, Vite, Tailwind CSS, Framer Motion et Radix UI. Les polices Inter Tight et Manrope sont servies localement avec leurs licences dans `public/fonts`.

Avec Node.js 20 et npm, lancer les commandes suivantes à la racine du dépôt.

```sh
npm ci
npm run dev
```

## Contenu

- Modifier les expériences, projets, passions et liens dans `src/portfolio.ts`. Vérifier le nombre de projets du Lab dans `src/App.tsx` quand le catalogue évolue.
- Garder le texte d’introduction de `src/components/Hero.tsx`, le profil de `src/components/About.tsx` et le PDF dans `public` à jour.
- Les illustrations au format WebP sont dans `public/atelier`. Les fichiers portant le suffixe `-960` sont destinés aux petits écrans.

## Vérification

```sh
npm run lint
npm run build
npm run preview
```

Sur ordinateur et mobile, vérifier le changement de vue, la navigation au clavier, la fermeture du menu avec Échap, les expériences dépliables, les liens du Lab, le téléchargement du CV et la copie de l’adresse e-mail. Contrôler aussi le rendu avec la réduction des animations activée.

La CI vérifie les demandes de fusion vers `main`. GitHub Pages publie le contenu de `dist` après fusion.
