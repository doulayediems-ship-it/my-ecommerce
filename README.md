# Kairos Store

Base de la boutique e-commerce Kairos Store, pensée pour une première mise en ligne progressive au Sénégal et en Afrique francophone.

## Structure
- `client/` : interface React + Vite, responsive et en français.
- `server/` : API Express existante, à auditer et sécuriser avant toute mise en production.
- `.github/workflows/ci.yml` : vérification automatique du build frontend et de la syntaxe JavaScript backend sur GitHub Actions.

## Démarrage du site
Depuis le dossier `client` :
```bash
npm install
npm run dev
```

Pour installer les trois parties depuis la racine :
```bash
npm run install-all
npm run dev
```

## État actuel
- Page d'accueil et navigation responsive.
- Trois univers provisoires : Sport & mode, Maison & quotidien, Tech & accessoires.
- Catalogue de démonstration sans faux prix ni faux stocks.
- Route de recherche produit placée avant la route dynamique d'identifiant.
- Vérification CI configurée pour compiler le frontend et contrôler la syntaxe du backend.
- API PostgreSQL préparée, mais aucune base de données distante n'est encore connectée.
- Création de commande et paiement volontairement désactivés côté API tant que le calcul des prix côté serveur, le contrôle du stock, les transactions et la confirmation sécurisée du paiement ne sont pas implémentés.
- Produits réels, coordonnées de contact, livraison, conditions de vente et moyens de paiement à valider avant lancement.

## Règles de lancement
Ne pas publier de disponibilité, de prix, de délai de livraison ou de promesse commerciale non confirmés. Ne pas activer de paiement avant validation des fournisseurs, des frais, des conditions et des tests de commande. Ne jamais placer de secrets ou de mots de passe dans le dépôt GitHub.
