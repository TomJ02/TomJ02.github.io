# Portfolio de Tauma

Site statique (HTML, CSS, un peu de JavaScript), sans framework ni étape de build, prêt pour GitHub Pages.

En ligne à l’adresse : https://tomj02.github.io

## Mettre en ligne

1. Sur GitHub, créer un dépôt **public** nommé exactement `TomJ02.github.io`, sans README.
2. Depuis ce dossier :

   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/TomJ02/TomJ02.github.io.git
   git push -u origin main
   ```

3. Dans le dépôt : **Settings > Pages**, source « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Le site est en ligne au bout d’une minute ou deux sur https://tomj02.github.io.

Chaque `git push` sur `main` met le site à jour.

## Modifier le contenu

Tout le texte est dans `index.html`.

- **Projets** : chaque projet est un bloc `<article class="project">`. Le statut se règle avec la classe :
  `status--live` (rond plein : en service, jouable), `status--wip` (demi-rond : en cours), `status--proto` (rond vide : prototype).
- **Contact** : l’e-mail et LinkedIn sont déjà prêts en commentaire dans la section `#contact`, il suffit de les décommenter.
- **Message HL7 du haut de page** : chaque champ cliquable est un `<span class="f">` avec trois attributs :
  `data-ref` (ex. `PID-5`), `data-name` (nom du champ) et `data-note` (l’explication affichée à côté).
  Le champ MSH-7 (`data-now`) est remplacé à l’ouverture par la date et l’heure de la visite.

## Fichiers

```
index.html            la page
404.html              page d’erreur (accusé de réception négatif)
assets/style.css      styles, thème clair et sombre automatique
assets/main.js        décodage du message HL7
assets/fonts/         Schibsted Grotesk et Martian Mono, hébergées localement
assets/favicon.svg
.nojekyll             sert les fichiers tels quels, sans Jekyll
```

Les polices sont hébergées dans le dépôt : aucune requête vers Google Fonts, aucun cookie, aucun traceur.
Elles sont sous licence SIL Open Font License.
