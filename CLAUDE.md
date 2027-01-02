# CLAUDE.md — mathieuthomasset.fr

Instructions et contexte pour les sessions de travail sur ce projet.

---

## Stack technique

- **Middleman 4.6.2** (Ruby, site statique)
- **Bootstrap 3.4.1** (CDN), Font Awesome 4.7.0 (CDN)
- **jQuery 3.7.1** (CDN), GLightbox 3.2.0, Masonry 4.2.2, imagesLoaded 4.1.4
- **Déploiement** : GitHub Pages via middleman-deploy
- **Push / pull GitHub** : `git push origin master` et `git pull origin master` (dépôt distant en HTTPS, identification déjà configurée, pas besoin de jeton dans la commande)
- **Déploiement en ligne** : `bundle exec middleman deploy` (lance le build lui-même)
- **Build** : `bundle exec middleman build`
- **Commits** : en français, co-signed `Claude Sonnet 4.6 <noreply@anthropic.com>`

---

## Conventions importantes

- **URLs canoniques** : `preferred_url` dans le frontmatter de chaque page (format `https://`)
- **Adresses absolues d'images** (balises de partage, JSON-LD) : toujours `image_url_absolue("moi.jpg")` (helper de `config.rb`), jamais `"https://..." + image_path` ni une adresse écrite en dur — l'empreinte du build et `relative_assets` cassent l'adresse
- **Détection articles blog** : `current_page.data.date` — présent uniquement dans les articles de blog, jamais dans les pages statiques
- **Lambda ERB** : dans les templates ERB, utiliser `_mtime = ->(path) { ... }` et non `def _mtime` (les méthodes `def` ne fonctionnent pas dans le contexte ERB de Middleman)
- **Données avec tirets** : les fichiers data avec tirets (`artisan-vendee.yml`) ne sont pas accessibles via `data.artisan_vendee` — toujours nommer les fichiers data avec des **underscores** (`artisan_vendee.yml`)
- **Ponctuation des textes du site** : pas de virgule devant "et", "ou", "ni", sauf pour fermer une incise (« 90 portraits, sérieux puis décalés, et une photothèque ») ou si la conjonction est répétée plus de deux fois.
- **Espaces insécables** : certains fichiers source contiennent des `\u00a0` (non-breaking spaces) hérités — si un Edit échoue sur une correspondance, réécrire le fichier entier avec Write

---

## Page d'accueil

Photos et textes se changent dans quatre fichiers de données, sans toucher au HTML. Gabarits : `source/layouts/_home_*.erb` ; styles : `source/stylesheets/layout/home.css`.

| Fichier | Contenu |
|---|---|
| `data/home_hero.yml` | Accroche, H1 (un seul sur la page) et photos d'ouverture. `width` et `height` = taille réelle de l'original ; `position` (facultatif) règle le recadrage, surtout sur téléphone |
| `data/home_presse.yml` | Logos de presse du bandeau (fichiers dans `source/images/logos-mono/`, au double de la taille d'affichage ; `largeur` et `hauteur` = taille affichée) et ligne de diffusion |
| `data/home_portfolio.yml` | Les trois onglets : titre, lien, bouton et 9 images chacun. `images` est recadré en 3:2, `pages` (presse) ne l'est jamais |
| `data/home_tirage.yml` | Section tirages : photo, texte et bouton |

- Le texte de présentation reste dans `source/index.html.erb`
- Une photo d'ouverture a besoin de ses variantes WebP `_720`, `_960`, `_1440` et de l'original en `.webp`
- `carousel.css` impose `height: 100%` à tout `.active` : garder la règle `.home-portfolio .active { height: auto; }`
- `data/home.yml` et `data/homecards.yml` ne servent plus à l'accueil, conservés au cas où le bloc Actualités reviendrait

---

## Pages Portraits et Entreprises

`/portraits` et `/entreprise` partagent le gabarit `source/layouts/_page_vitrine.erb` ; styles : `source/stylesheets/layout/page.css` (tout est préfixé `.pv`).

| Fichier | Contenu |
|---|---|
| `data/page_portraits.yml` | Textes, photos et FAQ de `/portraits` |
| `data/page_entreprise.yml` | Textes, photos, reportages et FAQ de `/entreprise` |
| `data/page_references.yml` | Logos clients et presse, communs aux deux pages |
| `data/page_port.yml` | Textes et photos de `/port-nantes-saint-nazaire`, même gabarit |
| `data/page_gouriniere.yml` | Textes et photos de `/fermes-de-la-gouriniere`, même gabarit |
| `data/page_virage.yml` | Textes, triptyques et photos de `/viragegroup`, même gabarit |

- **Grille de photos** : toujours 18 cases au total, une photo `vertical: true` compte pour deux — sinon la grille a un trou
- Triptyques : garder un nombre pair. Sur la page Virage, la grille de photos compte 6 cases et non 18.
- **Logos** : versions en une seule teinte dans `source/images/logos-mono/`, fichier au double de la taille d'affichage (`largeur` et `hauteur` dans le yml)
- **FAQ** : le JSON-LD `FAQPage` est généré depuis le même yml (`_page_faq_jsonld.erb`), ne pas l'écrire à la main
- `LaGouriniere_PAUL_10.jpg` montre Michel, malgré son nom : garder la légende « Michel »
- **Blocs facultatifs du gabarit** : `fil`, `triptyques` (avec `triptyques_titre`), `photos_titre`, `commande` (remplace les logos), `equipe`, `reportages`, `faq` ; `lien` remplace le lien PDF quand il n'y a pas de `portfolio`
- **Créer un autre reportage** : un fichier `data/page_xxx.yml`, une page `.html.erb`, une ligne dans `source/sitemap.xml.erb`
- La collaboration avec le port de Nantes Saint-Nazaire date de 2018 (pas 2017)
- Gourinière : commande groupée des quatre fermes. Yannick a quitté les fermes : ne pas le remettre sur cette page.
- **Image de partage** : `partage` et `partage_alt` dans l'en-tête de la page, image de 1200 x 630 px dans `source/images/`. Sans ces lignes, `partage.jpg` est utilisée.

---

## Ce qui a été fait — Audit SEO Étape 1

- Migration HTTP → HTTPS sur tous les fichiers (34 fichiers)
- `loading="lazy"` ajouté sur les 38 images
- `rel="preconnect"` + `rel="dns-prefetch"` pour Google Fonts
- JSON-LD complété : ProfessionalService, BreadcrumbList (pages internes), Article (articles blog)
- Sitemap réécrit dynamiquement : 8 → 50 URLs (pages, blog, tirages)
- Dépendances Phase 1 : Bootstrap 3.2.0 → 3.4.1, FA 4.6.1 → 4.7.0, CDN épinglés
- Gems supprimés : `jquery-middleman`, `font-awesome-sass` (chargés via CDN)

---

## Ce qui a été fait — Audit SEO Étape 2

### P0 — Corrections sémantiques
- `/publications` : nouveau H1 "Photographe de presse en Vendée — Publications & Agences" (fin du doublon homepage) + intro enrichie (carte de presse, AFP, Reuters, 150+ titres)
- `/bio` : H1 intégré dans le texte existant "Photographe professionnel en Vendée — Presse, entreprises, institutions & artisans" (sans élément visuel ajouté) ; équivalent visuel EN avec `style` inline identique au CSS `body h1`
- Création `/photographe-la-roche-sur-yon` (préfecture Vendée, zéro concurrent)
- Création `/photographe-artisan-vendee` + galerie `data/artisan_vendee.yml` dédiée (11 images)

### P1 — Nouvelles pages et maillage
- Refonte `/photographe-nantes` : suppression mariage/particuliers, recentrage B2B pur
- Création `/photographe-agriculture-vendee` + galerie `data/agriculture_vendee.yml` (10 images) + liens vers 6 articles blog ferme
- Liens internes ajoutés dans les 6 articles "portraits de ferme" → `/photographe-agriculture-vendee`

### P2 — Contenu
- FAQ Q4 "portrait LinkedIn professionnel en Vendée" ajoutée dans `/portraits`
- 3 articles de blog rédigés et illustrés (3 photos chacun) :
  - `/portrait-linkedin-professionnel-vendee`
  - `/preparer-reportage-photo-entreprise-vendee`
  - `/photo-savoir-faire-artisanal-vendee`

---

## Ce qui reste à faire

### Immédiat — En suspens
- **Galerie `/photographe-la-roche-sur-yon`** : utilise actuellement `data.vendee` (galerie générale). L'utilisateur a indiqué avoir fait sa sélection de son côté mais aucune galerie dédiée `roche_sur_yon.yml` n'a été créée. À confirmer si une galerie dédiée est souhaitée.

### Phase 2 dépendances — COMPLET
- **jQuery 1.12.4 → 3.7.1** : migration faite le 7 mars 2026 (commit 480f381), chargé par CDN dans `source/layouts/layout.erb`

### Audit SEO Étape 3 — COMPLET

**A — Maillage interne** ✅ commit 8bd0bda
- Liens depuis `/entreprise` (panels 4+5, FAQ Q5), `/photographe-vendee`, `/index` vers les 3 nouvelles pages
- Fix : guillemets typographiques (U+2018/2019) dans ERB → SyntaxError Ruby — toujours utiliser des quotes ASCII droites dans `<%= %>`

**B — Schema.org FAQPage** ✅ commit 8e0d721
- `/portraits` : FAQPage JSON-LD (4 Q&A) injecté dans `<head>` via `content_for :head`
- Mécanisme `content_for :head` / `yield_content :head` ajouté dans `layout.erb` — réutilisable pour toutes les pages

**C — Conversion /tirages** ✅ commits 00e260a + 51fe3dc + d80ef41
- FAQPage JSON-LD sur `/tirages` (dynamique depuis `data/tiragesfaq.yml`)
- Product JSON-LD sur chaque `/tirages/:id` (prix min/max, stock, image fingerprinted)
- Bouton "Commander ce tirage" rendu visible (`<% link_to do %>` → `<a href>`)
- Pré-remplissage formulaire restauré (`?tirage=` dans href)
- Social proof : section expédition + packaging dans `_tiragesinfos.erb`
- Fix : `<%= link_to ... do %>` multi-lignes génère `do).to_s` invalide dans Tilt — utiliser `<a href>` direct

**D — Performance** ✅ commit 032a6ff
- Font Awesome CSS : non-bloquant (`media=print onload` + `<noscript>` fallback)
- GLightbox CSS : déplacé de `<body>` vers `<head>`, non-bloquant
- Homepage LCP : `<link rel=preload fetchpriority=high>` sur la première image carousel (URL fingerprinted via `image_path()`)
- WebP non implémenté (847 images, 407 MB — nécessite pipeline `cwebp`/`libvips` + intégration `<picture>` dans les templates)

---

## Décisions importantes prises

| Décision | Détail |
|---|---|
| HTTPS partout | Toutes les URLs internes et CDN en `https://` — ne jamais revenir en `http://` |
| Pas de H1 doublon | Chaque page doit avoir un H1 unique et différent des autres pages |
| Blog détecté par `date` | Seuls les articles de blog ont `date:` dans le frontmatter — ne pas ajouter `date:` aux pages statiques |
| Galeries dédiées par page | Chaque nouvelle page SEO locale a son propre fichier yml (`artisan_vendee.yml`, `agriculture_vendee.yml`) plutôt que de réutiliser un yml partagé |
| `/photographe-nantes` 100% B2B | Toute référence au mariage et aux particuliers supprimée — ne pas réintroduire |
| Portfolio mariage supprimé | Le lien `Portfolio_Mariage_MThomasset.pdf` retiré de `/photographe-nantes` |
| jQuery 3.7.1 | Version en place depuis mars 2026 — ne pas revenir à la 1.12.4 (CVE) |
| Sitemap dynamique | Le sitemap est généré par ERB depuis les fichiers source — ne pas créer de sitemap statique |
| Images `grasla*` à garder | Plus utilisées depuis le retrait de `/exposition-voie` (janvier 2027), mais réservées à une future série de tirages — ne pas les supprimer lors d'un ménage des images inutilisées |
| Commits en français | Messages de commit en français, toujours co-signés Claude Sonnet 4.6 |
