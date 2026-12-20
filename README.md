# Vinted Assistant

Assistant web indépendant pour préparer plus vite des brouillons d'annonces et suivre ses ventes.

## Fonctionnalités de cette première version

- Formulaire de description d'article.
- Génération locale d'un titre et d'une description à partir des informations saisies.
- Copie du brouillon pour le coller dans Vinted.
- Suivi manuel des ventes et du chiffre d'affaires (données conservées en mémoire tant que la page reste ouverte).
- Interface responsive en français.

## Lancer le projet

Prérequis : Node.js 18.17 ou supérieur.

```bash
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

## Limites actuelles

La génération est une première version basée sur un modèle de texte simple : aucune API IA n'est encore connectée, aucune photo n'est analysée et les prix ne sont pas estimés à partir des ventes comparables. Les ventes ne sont pas encore enregistrées dans une base de données.

L'outil ne se connecte pas à Vinted et ne publie ni ne négocie automatiquement. L'utilisateur vérifie chaque annonce et effectue lui-même les actions sur Vinted.

## Prochaines étapes

1. Ajouter une vraie API IA pour rédiger les annonces à partir de photos et de détails.
2. Ajouter une estimation de prix avec des données fiables et disponibles légalement.
3. Ajouter une base de données et un compte utilisateur pour conserver le stock et les ventes.
4. Déployer l'application sur un hébergeur web.
