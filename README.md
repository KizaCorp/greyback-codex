# Codex de la famille Greyback

Site de lore de la famille Greyback pour le roleplay : plafond étoilé enchanté, bougies flottantes, grimoire en parchemin, sceau d'obsidienne des Sept Péchés, tapisserie généalogique et lettre scellée.

Site 100 % statique (HTML, CSS, JavaScript), sans build ni dépendance.

## Structure

```
index.html              Structure et textes des chapitres
css/style.css           Tous les styles
js/data.js              LES DONNÉES DU LORE (héritiers, péchés, branches)
js/main.js              Animations, iris, sceau, tapisserie, fiches
assets/portraits/       Portraits des personnages
.github/workflows/      Déploiement automatique sur GitHub Pages
```

## Faire évoluer le lore

Presque tout se passe dans `js/data.js` :

- `HEIRS` : un objet par héritier
  - `nom`, `joueur`, `race`
  - `sexe` : `'H'` (œil gauche jaune luminescent) ou `'F'` (yeux vairons)
  - `peche` : `luxure`, `colere`, `orgueil`, `envie`, `avarice`, `gourmandise`, `paresse`
  - `oeil` : couleur du second œil, ex. `'#a3241f'` (`null` = à définir)
  - `img` : chemin d'un portrait, ex. `'assets/portraits/seth.jpg'` (`null` = portrait peint)
  - `bio` : liste de paragraphes affichés dans la fiche
- `ANCESTOR` : Darian Greyback
- `SINS` : couleur, description et symbole de chaque péché
- `BRANCHES` : les branches de la famille

Les textes des chapitres sont directement dans `index.html`.

### Ajouter un portrait

1. Dépose l'image dans `assets/portraits/` (JPG ou WebP, format portrait 3:4 de préférence).
2. Renseigne `img: 'assets/portraits/nom.jpg'` sur l'héritier dans `js/data.js`.

## Lancer en local

Ouvre simplement `index.html` dans un navigateur, ou lance un petit serveur :

```bash
npx serve .
# ou
python -m http.server 8000
```

## Mettre en ligne avec GitHub Pages

```bash
git remote add origin https://github.com/<ton-compte>/greyback-codex.git
git push -u origin main
```

Puis sur GitHub : **Settings → Pages → Source : GitHub Actions**. Chaque push sur `main` redéploie le site automatiquement, à l'adresse `https://<ton-compte>.github.io/greyback-codex/`.
