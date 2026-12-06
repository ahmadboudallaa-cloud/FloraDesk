# 🌱 FloraDesk — Gestion de pépinière & météo agricole

FloraDesk est une application web développée en JavaScript Vanilla qui permet de gérer l'inventaire d'une pépinière et de consulter les conditions météorologiques d'une ville afin de faciliter la gestion du stock et l'adaptation de l'arrosage.



## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs)
- Nombre total de références végétales.
- Quantité totale des plantes en stock.
- Valeur totale du stock en DH.
- Actualisation automatique des indicateurs après chaque opération CRUD.

### 🪴 Gestion de l'inventaire
- Affichage des plantes depuis un fichier JSON.
- Ajout de nouvelles plantes avec validation des champs par Regex.
- Modification des informations d'une plante.
- Suppression avec confirmation.
- Détection automatique des stocks critiques (quantité inférieure ou égale à 5).

### 🌦️ Météo par ville
- Recherche météo par nom de ville.
- Affichage de la température et de la vitesse du vent.
- Icône météo adaptée aux conditions actuelles.
- Conseils d'arrosage selon les conditions météorologiques.
- Loader pendant le chargement et gestion des erreurs.

### 🔎 Recherche, filtrage et tri
- Recherche instantanée par nom de plante.
- Filtrage par catégorie.
- Tri par nom, prix et quantité.
- Gestion des résultats vides avec un message dédié.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique |
| Tailwind CSS | Mise en forme et responsive design |
| JavaScript ES6+ | Logique et interactions |
| Axios | Requêtes HTTP vers l'API météo |
| Fetch API | Chargement des fichiers JSON |
| Open-Meteo API | Géolocalisation et données météo |
| Vite | Environnement de développement |
| Git & GitHub | Gestion de versions |

## 🌐 API utilisée

FloraDesk utilise l'API gratuite **Open-Meteo**, sans clé API.

- **Geocoding API** : recherche d'une ville et récupération de ses coordonnées géographiques.
- **Forecast API** : récupération des conditions météorologiques actuelles.

Documentation : https://open-meteo.com/

## 📁 Structure du projet

```text
FloraDesk/
│
├── public/
│   ├── data/
│   │   ├── plants.json
│   │   └── icones.json
│   └── images/
│
├── src/
│   ├── javascript/
│   │   └── main.js
│   └── style.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

*La structure peut être adaptée selon l'organisation réelle du projet.*

## ⚙️ Installation et lancement

### 1. Cloner le dépôt

```bash
git clone https://github.com/ahmadboudallaa-cloud/FloraDesk.git
```

### 2. Accéder au dossier

```bash
cd FloraDesk
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir ensuite l'adresse locale affichée dans le terminal par Vite.

## 🧠 Concepts JavaScript utilisés

Ce projet m'a permis de mettre en pratique plusieurs notions fondamentales de JavaScript :

- Manipulation du DOM et création dynamique d'éléments.
- Gestion des événements avec `addEventListener`.
- Tableaux et objets JavaScript.
- Méthodes `map()`, `filter()`, `reduce()`, `find()` et `sort()`.
- Validation des formulaires avec les expressions régulières (Regex).
- Programmation asynchrone avec `async / await`.
- Gestion des erreurs avec `try / catch / finally`.
- Requêtes HTTP avec Fetch API et Axios.

## 🎯 Objectif pédagogique

Ce projet individuel a été réalisé dans le cadre de ma formation en développement web à **YouCode**. Il avait pour objectif de renforcer mes compétences en JavaScript Vanilla, manipulation du DOM, gestion des données et consommation d'API externes.

## 👨‍💻 Auteur

**Ahmed Boudallaa**

- GitHub : https://github.com/ahmadboudallaa-cloud
- Projet : FloraDesk

---

*FloraDesk — Simplifier la gestion de votre pépinière, une plante à la fois.* 🌱