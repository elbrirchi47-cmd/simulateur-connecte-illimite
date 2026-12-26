# Journal des versions

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit [SemVer](https://semver.org/lang/fr/).

## [Non publié]

### Ajouté

- Générateur de portefeuilles de cycle en mode simulation : identifiant déterministe par cycle, calculé en SHA-256 à partir d'une graine publique, capital fictif cumulé et empreinte de graine vérifiable. Aucune clé privée, aucune adresse de portefeuille, aucun secret stocké.
- Explication pas à pas de la dérivation, avec le message exact et le condensat SHA-256 du cycle 1 affichés en clair.
- Exports JSON et CSV des cycles générés, produits localement, avec avertissement de simulation.
- Dix tests supplémentaires : vecteurs SHA-256 conformes à Node, déterminisme entre sessions, unicité par graine, format des identifiants, bornes du nombre de cycles, effacement, exemple de dérivation, contenu des exports JSON et CSV, export sans cycle généré.

## [1.0.0] — 2026-12-27

Première version publique.

### Ajouté

- Simulateur de valorisation fictive : prix de base, coefficient de palier, seuil d'auto-conversion, deux profils de cadence.
- Deux modes commutables : **Simulation** (valeurs fictives) et **Réel** (données on-chain en lecture seule).
- Connecteur wallet EIP-1193 en lecture seule : adresse, réseau, solde natif, dernier bloc ; prise en charge d'Ethereum, Sepolia, Polygon, Arbitrum, OP Mainnet, BNB Chain et Base.
- Journal d'exécution horodaté avec export JSON et CSV généré dans le navigateur.
- Modèle de croissance par scouts : portée, participants actifs, valeur créée pour le système, sans rémunération individuelle.
- Interface bilingue français/anglais avec sélecteur de langue, paramètre `?lang=en` et mémorisation du choix.
- Métadonnées SEO, données structurées, image sociale, manifeste d'installation, page 404 dédiée.
- Suite de 16 tests automatisés, intégration continue GitHub Actions.
- Documentation : `README.md`, `STRATEGY.md`, `SECURITY.md`, `PROMOTION.md`, `CONTRIBUTING.md`.

### Sécurité

- Politique de sécurité du contenu stricte : `default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-ancestors 'none'`.
- Aucune ressource tierce, aucune télémétrie, aucun cookie.
- Valeurs restaurées depuis le stockage local converties, bornées et typées ; entrées invalides rejetées.
- Journal échappé caractère par caractère ; messages d'erreur wallet tronqués puis échappés.
- Aucune méthode de signature ou d'envoi de transaction appelée, garantie par un test.
