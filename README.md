## Salut — Oasis créative francophone

Un site Next.js imaginé comme un cocon numérique pour accueillir les créatifs francophones avec chaleur. On y découvre des rituels quotidiens, des cartes ressources et une lettre communautaire afin de garder l’inspiration vivante.

### Aperçu
- Hero immersif avec salutations multilingues animées.
- Cartes de mises en avant, timeline quotidienne et bloc contact/newsletter.
- Interface lumineuse propulsée par Tailwind CSS et app router Next.js.

## Démarrage local

```bash
npm install
npm run dev
```

Navigue ensuite vers [http://localhost:3000](http://localhost:3000).

### Scripts utiles
- `npm run dev` — lance le serveur de développement.
- `npm run build` — génère l’application prête à déployer.
- `npm run start` — démarre le serveur de production local après build.
- `npm run lint` — analyse le code avec ESLint.

## Déploiement

Le projet est prêt pour une mise en production sur [Vercel](https://vercel.com). Une fois les tests passés, exécute :

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-aa38e80c
```

Après quelques secondes de propagation DNS, vérifie la mise en ligne via :

```bash
curl https://agentic-aa38e80c.vercel.app
```
