# JULYANNO Concept — site officiel

Coiffeur homme & barbier · 148 Rue Loris Batignani, 54640 Tucquegnieux.

## Direction artistique — « Noir atelier »

- **Palette** : noir d'encre `#0A0A09`, ivoire chaud `#ECE6DA`, un seul accent laiton `#C6A15B`.
- **Logo officiel** vectorisé (`public/logo.svg`, `src/content/logo-paths.ts`) avec son halo lumineux : allumage façon néon et reflet laiton dans le hero.
- **Typographie** : Saira (sans large et carrée, dans l'esprit du logo : light pour les titres, bold italique pour les accents) + Manrope (texte).
- **Motion** : fumée + faisceau lumineux en WebGL dans le hero, scroll inertiel (Lenis),
  révélations au scroll (GSAP ScrollTrigger), sections épinglées (savoir-faire horizontal,
  AVANT → APRÈS), la page change de couleur en descendant (noir → fumée → ivoire → noir).

## Stack

Next.js (export statique) · React · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · polices auto-hébergées (Fontsource).
Aucune librairie 3D : le shader WebGL fait ~150 lignes, tourne à résolution réduite et se met en pause hors écran.

```bash
npm install
npm run dev        # http://localhost:3000
NEXT_PUBLIC_SITE_URL=https://votre-domaine.fr npm run build   # → dossier out/ (hébergeable partout)
```

Le dossier `out/` se déploie tel quel sur Vercel, Netlify, OVH, o2switch, etc.

## Mettre à jour le contenu

**Tout est dans `src/content/site.ts`.** Les champs à `null` ne s'affichent pas — rien n'est inventé.

| À fournir | Champ | Effet |
|---|---|---|
| Lien de réservation (Planity…) | `bookingUrl` | Tous les boutons « Prendre rendez-vous » ouvrent la réservation ; chaque ligne de tarif devient cliquable ; `ReserveAction` ajouté au schema.org |
| Téléphone / e-mail | `contact.phone`, `contact.email` | Ajoutés dans Contact + données structurées |
| Instagram / Facebook / TikTok | `socials.*` | Ajoutés dans Contact, footer et `sameAs` |
| Photos | `gallery` (+ fichiers dans `public/gallery/`) | La galerie typographique est remplacée par une galerie photo (rideau au scroll, visionneuse, ratios respectés) |
| Vidéo d'ambiance | `heroVideo` | Remplace le shader du hero |
| URL du site | variable `NEXT_PUBLIC_SITE_URL` au build | Canonical, Open Graph, sitemap, robots |

Exemple de photo :

```ts
gallery: [
  { src: "/gallery/degrade-01.jpg", alt: "Dégradé américain et contours nets", width: 1200, height: 1500 },
],
```

Conseil : photos en JPEG/WebP, ~1600 px de large maximum.

**Déjà branchés** : réservation Fresha (`bookingUrl`) et Instagram `@julyanno_concept`.

**Logo** : composant `src/components/ui/Logo.tsx` (inline, animable) et `LogoImg` (fichier `public/logo.svg`). Favicon = le « J » du logo.

## SEO local

- Données structurées `HairSalon` (adresse, horaires, 7 prestations avec prix et durées) + `FAQPage`.
- Title / description / Open Graph orientés sur « coiffeur homme Tucquegnieux », « barbier Tucquegnieux », etc.
- `sitemap.xml`, `robots.txt`, manifest, image de partage 1200×630.
- À faire côté salon : fiche Google Business Profile avec la même adresse et le même nom, puis lien vers le site.

## Performance & accessibilité

- Export statique, aucun serveur, polices auto-hébergées (sous-ensembles chargés à la demande).
- Animations GPU (transform / opacity / clip-path), scroll natif sur tactile, parallaxe réduite sur mobile.
- Carte Google en `loading="lazy"`, intro courte uniquement à la première visite.
- `prefers-reduced-motion` respecté (animations coupées, contenu visible immédiatement).
- Textes animés doublés d'une version lisible par les lecteurs d'écran, focus visibles, menu clavier (Échap).
