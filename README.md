# 🥦 AntiGaspe

Application mobile (Expo / React Native) qui aide à réduire le gaspillage alimentaire domestique : suivre les ingrédients de son frigo, être alerté avant péremption, et découvrir des recettes adaptées à ce qu'on a déjà — via un système de swipe façon Tinder.

## Sommaire

- [Contexte](#contexte)
- [MVP — ce qui est fait](#mvp--ce-qui-est-fait)
- [Cahier des charges](#cahier-des-charges)
- [Modèle économique](#modèle-économique)
- [Stack technique](#stack-technique)
- [Installation](#installation)
- [Pistes d'évolution](#pistes-dévolution)

## Contexte

En France, un foyer jette en moyenne l'équivalent de **30 kg de nourriture par an**, dont une bonne part encore consommable. Les causes principales : oubli de ce qui est au frigo, dates de péremption non anticipées, et manque d'idées de recettes pour écouler des produits avant qu'ils ne soient perdus.

AntiGaspe s'attaque à ce problème avec une approche volontairement **ultra-minimaliste** : pas de scan de ticket de caisse, pas de base de données produits à maintenir — l'utilisateur déclare lui-même ce qu'il a, et l'app le pousse vers des recettes qui utilisent ces ingrédients en priorité.

## MVP — ce qui est fait

| Écran | Rôle |
|---|---|
| **Connexion / Inscription** | Compte email + mot de passe (Supabase Auth), session persistée |
| **Mon Frigo** | Liste des ingrédients (nom, quantité, unité, date de péremption), triée par urgence, ajout manuel, suppression |
| **Ajout ingrédient** | Formulaire modal — nom, quantité, unité, date de péremption (saisie libre ou raccourcis "+3 jours", "+1 semaine"...) |
| **Swipe Recettes** | Deck de recettes façon Tinder (swipe gauche = passer, droite = liker), badge **"Anti-gaspi"** si la recette utilise un ingrédient qui périme bientôt, badge **⚠️ allergène/régime** si conflit avec le profil |
| **Détail recette** | Photo, temps/portions, ingrédients **possédés vs manquants**, étapes de préparation, like/unlike |
| **Favoris** | Historique des recettes likées, pour les retrouver plus tard |
| **Profil / Réglages** | Thème clair/sombre (persisté), régime alimentaire, allergies, déconnexion |

Fonctionnalités transverses :
- **Thème clair/sombre** avec bouton de bascule manuel (persisté), palette blanc + bleu clair en mode clair
- **Secouer le téléphone** pour remélanger le deck de recettes une fois épuisé (`expo-sensors`)
- **Bandeau hors-ligne** affiché sur tous les écrans quand la connexion réseau est perdue
- Correspondance ingrédients ↔ recettes et détection des conflits régime/allergie basées sur le contenu réel du frigo

## Cahier des charges

### Objectifs fonctionnels

1. Permettre à l'utilisateur de **déclarer et suivre** les ingrédients de son frigo avec leur date de péremption.
2. **Alerter visuellement** sur l'urgence de consommation (périmé / urgent / bientôt / ok), sans notification intrusive dans le MVP.
3. **Recommander des recettes** en fonction du contenu du frigo, en mettant en avant celles qui utilisent des ingrédients bientôt périmés.
4. Permettre de **sauvegarder des recettes** pour y revenir plus tard (favoris).
5. Prendre en compte les **restrictions alimentaires** de l'utilisateur (régime, allergies) et l'avertir en cas de conflit avec une recette.
6. Fonctionner en **mode dégradé hors-ligne** (l'app ne doit pas planter sans réseau ; l'utilisateur doit être informé de son état de connexion).

### Exigences non-fonctionnelles

- **Cross-plateforme** : iOS, Android et Web depuis une base de code unique (Expo Router).
- **Accessibilité visuelle** : contraste correct en thème clair *et* sombre (aucun texte blanc sur fond blanc, aucun texte sombre sur fond sombre).
- **Persistance locale** des préférences (thème, favoris, régime/allergies) sans dépendre systématiquement du réseau.
- **Authentification sécurisée** déléguée à un service tiers (Supabase Auth) plutôt que gérée en interne.
- **Temps de prise en main** : ajout d'un ingrédient en moins de 15 secondes, formulaire à 4 champs maximum.


## Modèle économique

AntiGaspe vise un modèle **freemium**, cohérent avec une cible grand public sensible au gaspillage alimentaire (peu encline à payer d'emblée) :

### Gratuit (cœur du MVP)
Frigo illimité, swipe de recettes, favoris, profil régime/allergies — l'usage de base doit rester 100 % gratuit pour maximiser l'adoption et l'impact anti-gaspi (c'est la mission de l'app).

### Premium (abonnement, ~2,99 €/mois ou ~19,99 €/an)
- Statistiques personnelles : kilos de nourriture évités, estimation d'argent économisé dans le temps
- Recettes illimitées avancées / filtrage fin (temps de préparation, budget, saisonnalité)
- Export de la liste des ingrédients manquants (liste de courses)
- Profils multiples (foyer / colocation) sur un même compte
- Suppression de toute publicité (si de la publicité est introduite en version gratuite)


## Stack technique

- **Expo SDK 54** / **Expo Router** (navigation par fichiers, typed routes)
- **React Native 0.81** + **React 19**, React Compiler activé
- **Supabase** (Auth email/mot de passe + base de données)
- **react-native-reanimated** + **react-native-gesture-handler** pour le deck de swipe
- **expo-sensors** (accéléromètre) pour le secouement
- **@react-native-community/netinfo** pour la détection hors-ligne
- **AsyncStorage** pour la persistance locale (thème, favoris, préférences)
- TypeScript strict, ESLint (`eslint-config-expo`)

## Installation

### Prérequis
- Node.js LTS et npm
- Un compte [Supabase](https://supabase.com) (gratuit) avec un projet créé
- Pour tester sur mobile : l'app [Expo Go](https://expo.dev/go), ou un simulateur iOS/émulateur Android

### 1. Cloner et installer les dépendances

```bash
git clone <url-du-repo>
cd AntiGaspe
npm install
```

### 2. Configurer les variables d'environnement

Copier `.env.example` en `.env` et renseigner les clés de votre projet Supabase (`Project Settings > API` sur supabase.com) :

```bash
cp .env.example .env
```

```env
EXPO_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=sb_publishable_xxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. Lancer le projet

```bash
npx expo start
```

Depuis le terminal, choisissez ensuite d'ouvrir l'app sur :
- **Android** : émulateur ou appareil physique via Expo Go (`npm run android`)
- **iOS** : simulateur ou appareil physique via Expo Go (`npm run ios`)
- **Web** : navigateur (`npm run web`)

### 4. Build de production (optionnel)

Le projet est configuré pour [EAS Build](https://docs.expo.dev/build/introduction/) (`eas.json` présent). Après connexion à un compte Expo (`eas login`) :

```bash
eas build --platform android --profile production
eas build --platform ios --profile production
```

## Pistes d'évolution

- Scan de ticket de caisse ou code-barres pour peupler le frigo automatiquement
- Notifications push de rappel avant péremption
- Génération automatique de liste de courses à partir des ingrédients manquants
- Statistiques anti-gaspi (kilos / euros économisés dans le temps)
- Partenariats commerces locaux pour les invendus (déstockage anti-gaspi)
