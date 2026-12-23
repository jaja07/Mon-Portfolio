# Portfolio — Jarfino Houngbadji

Mon portfolio personnel, en français et en anglais. Il présente mes projets en intelligence artificielle : systèmes agentiques, computer vision, recherche appliquée, MLOps et data science.

Je suis ingénieur IA et machine learning, basé à Rennes · [LinkedIn](https://www.linkedin.com/in/jarfino-houngbadji/) · [GitHub](https://github.com/jaja07)

## Ce que contient le site

- **Deux langues, FR et EN.** À la première visite, le site suit la langue du navigateur. Ensuite, il garde le dernier choix fait avec le bouton FR / EN.
- **Thème clair ou sombre**, gardé d'une visite à l'autre.
- **Une page par projet** (`/projets/<slug>`) : contexte, rôle, fonctionnalités, architecture, stack, métriques et lien vers le dépôt.
- **Une recherche dans les projets** sur le nom, la description, la catégorie et la stack. Elle ignore les majuscules et les accents.
- **Un fond animé en dégradé 3D** (Three.js). Il se charge après le contenu pour ne pas ralentir l'affichage.
- **Un formulaire de contact** qui envoie les messages par EmailJS, sans serveur.
- **Le CV en PDF**, téléchargeable depuis l'accueil.

## Stack

| Rôle | Outils |
| --- | --- |
| Interface | React 19, React Router 7 |
| Build | Vite 7 |
| Styles | Tailwind CSS 4 |
| Fond animé | Three.js, @react-three/fiber, @shadergradient/react |
| Icônes | lucide-react, Iconify (via unplugin-icons) |
| Formulaire de contact | EmailJS |
| Hébergement | Vercel |

## Lancer le projet en local

Il faut Node.js 20.19 ou plus récent.

```bash
git clone https://github.com/jaja07/Mon-Portfolio.git
cd Mon-Portfolio
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:3001.

| Commande | Effet |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Construit le site dans `dist/` |
| `npm run preview` | Sert le build de `dist/` pour le vérifier avant de déployer |
| `npm run lint` | Vérifie le code avec ESLint |

### Variables d'environnement

Le formulaire de contact a besoin de trois clés EmailJS. Crée un fichier `.env` à la racine :

```bash
VITE_EMAIL_JS_SERVICE_ID=...
VITE_EMAIL_JS_TEMPLATE_ID=...
VITE_EMAIL_JS_PUBLIC_KEY=...
```

Ces valeurs se trouvent dans le tableau de bord EmailJS. Le modèle d'e-mail reçoit trois champs : `name`, `email` et `message`.

Sans ces clés, le site fonctionne, mais l'envoi du formulaire échoue. Vite copie ces valeurs dans le JavaScript envoyé au navigateur, donc tout le monde peut les lire. C'est prévu pour la clé publique EmailJS. Pour éviter les abus, limite dans EmailJS les domaines autorisés à envoyer des messages.

## Organisation du code

```text
public/
  Jarfino_HOUNGBADJI.pdf    CV téléchargeable
  projects/                 Images des projets
src/
  pages/                    Accueil, page projet, page « thèmes », 404
  components/               Sections de l'accueil et éléments réutilisables
  data/
    projects.js             Contenu de tous les projets (FR et EN)
    categories.js           Catégories : nom, couleurs, style du badge
  i18n/                     Gestion de la langue et textes de l'interface
  hooks/                    Thème clair / sombre, notifications
vercel.json                 Règle de réécriture pour les liens directs
```

## Ajouter un projet

Tout le contenu d'un projet tient dans un objet de [src/data/projects.js](src/data/projects.js). Ajoute un objet au tableau `projects` : sa page `/projets/<slug>` et sa carte sur l'accueil apparaissent automatiquement.

Chaque texte s'écrit dans les deux langues, sous la forme `{ fr: '…', en: '…' }`.

```js
{
  slug: 'mon-projet',                // l'URL de la page : /projets/mon-projet
  name: 'Mon projet',
  tagline: { fr: '…', en: '…' },     // une ligne, sur la carte et sous le titre de la page
  category: 'agents',                // agents, vision, research, cloud, rl ou data
  year: '2026',
  period: { fr: 'mars 2026', en: 'Mar 2026' },
  context: { fr: 'Projet personnel', en: 'Personal project' },
  role: { fr: '…', en: '…' },
  summary: { fr: '…', en: '…' },     // résumé utilisé par la recherche
  overview: { fr: ['…'], en: ['…'] },        // un paragraphe par élément
  highlights: { fr: ['…'], en: ['…'] },      // liste à puces
  architecture: [
    { title: { fr: '…', en: '…' }, description: { fr: '…', en: '…' } },
  ],
  stack: ['Python', 'FastAPI'],      // stack complète, sur la page du projet
  cardTags: ['Python'],              // quelques tags, sur la carte
  repoUrl: 'https://github.com/…',
  // Facultatif :
  image: '/projects/mon-projet.jpg', // sinon, une couverture est générée d'après la catégorie
  metrics: [{ value: '0.95', label: { fr: 'précision', en: 'accuracy' } }],
}
```

Pour ajouter une image, place-la dans `public/projects/`. Pour créer une catégorie, ajoute-la dans [src/data/categories.js](src/data/categories.js).

Les textes de l'interface (menus, boutons, titres de section) sont dans [src/i18n/translations.js](src/i18n/translations.js).

## Déploiement

Le site est déployé sur Vercel, relié à ce dépôt GitHub : chaque push sur `main` publie une nouvelle version.

- Vercel détecte Vite tout seul : il lance `npm run build` et publie le dossier `dist/`.
- Les trois variables `VITE_EMAIL_JS_*` doivent aussi être définies dans les réglages du projet Vercel (*Settings → Environment Variables*).
- [vercel.json](vercel.json) renvoie toutes les URLs vers `index.html`. Sans cette règle, ouvrir ou recharger une page comme `/projets/aria` donnerait une erreur 404. Les fichiers qui existent vraiment (scripts, images, CV) restent servis normalement.
- L'adresse anglaise `/projects/<slug>` redirige vers `/projets/<slug>`.
