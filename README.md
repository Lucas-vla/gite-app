# Mélèze Lodge — Site de réservation

Application **React + Vite**. Le formulaire de réservation envoie un **email au
propriétaire** (via le service gratuit Web3Forms) — **aucune base de données**.

---

## 🚀 Démarrer le site (sur votre ordinateur)

1. Installer [Node.js](https://nodejs.org) (version 18 ou plus) si ce n'est pas fait.
2. Ouvrir un terminal dans ce dossier, puis :

```bash
npm install      # à faire une seule fois
npm run dev      # lance le site en mode développement
```

3. Ouvrir l'adresse affichée (en général http://localhost:5173).

Pour générer la version finale à mettre en ligne :

```bash
npm run build    # crée un dossier "dist/" prêt à héberger
npm run preview  # prévisualise la version finale
```

Le dossier `dist/` peut être déposé tel quel sur un hébergement gratuit
(Netlify, Vercel, GitHub Pages, OVH, etc.).

---

## ✉️ Activer l'envoi des emails (important)

Par défaut, le formulaire ouvre le logiciel de mail du visiteur (repli "mailto").
Pour que les demandes **arrivent directement dans la boîte du propriétaire** :

1. Aller sur **https://web3forms.com**
2. Saisir **l'email du propriétaire** (celui qui recevra les réservations) →
   *Create Access Key*.
3. Une **clé d'accès** est envoyée par email (ex. `a1b2c3d4-....`).
4. Ouvrir le fichier **`src/config.js`** et :
   - coller la clé dans `web3formsAccessKey`
   - mettre la même adresse dans `ownerEmail`
5. Relancer `npm run dev` (ou refaire `npm run build`).

C'est tout : chaque demande de réservation arrivera par email.

---

## 🖊️ Modifier les textes

Tout le texte (français **et** anglais) est dans **`src/content.js`**.
Modifiez les valeurs entre guillemets — par exemple le titre, les descriptions
de chambres, les prix, le téléphone, l'adresse, etc.

- `translations.fr` = version française
- `translations.en` = version anglaise
- `brand` = nom du lieu, sous-titre, année

---

## 🖼️ Changer les images

Les images sont listées en haut de **`src/content.js`** (objet `images`).

**Option A — la plus simple :** remplacez l'URL d'une image par celle d'une
autre photo en ligne.

**Option B — vos propres fichiers :**
1. Déposez vos photos dans le dossier **`src/assets/`**.
2. En haut de `src/content.js`, ajoutez par exemple :
   ```js
   import heroImg from './assets/ma-photo.jpg'
   ```
3. Utilisez-la : `hero: heroImg,`

Les images concernées : `hero` (grande photo d'accueil), `intro1` / `intro2`
(section expérience), `room1`–`room3` (chambres), `gallery1`–`gallery4` (galerie).

---

## 📁 Structure du projet

```
meleze-lodge/
├─ index.html              # page hôte + polices
├─ src/
│  ├─ config.js            # ⚙️ EMAIL : clé Web3Forms + email du propriétaire
│  ├─ content.js           # ✍️ TEXTES + IMAGES (à personnaliser)
│  ├─ App.jsx              # structure de la page (design)
│  ├─ styles.css           # styles globaux + responsive mobile
│  ├─ main.jsx             # point d'entrée React
│  ├─ assets/              # déposez vos photos ici (option B)
│  └─ components/
│     └─ ReservationForm.jsx  # formulaire + envoi de l'email
└─ package.json
```

> ⚠️ Les données actuelles (textes, prix, photos) sont des **exemples de
> démonstration**. Pensez à les remplacer par les vraies infos du lieu.
