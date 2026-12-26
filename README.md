# Simulateur Connecté Illimité & Wallet

Démonstrateur pédagogique open source, sans serveur et sans dépendance : il montre, chiffres à l'appui, comment fonctionne une « valorisation illimitée » — et pourquoi elle ne produit aucune richesse réelle.

**Site en ligne :** https://elbrirchi47-cmd.github.io/simulateur-connecte-illimite/

## Ce que c'est

- Un simulateur qui calcule localement une valorisation fictive (paliers, conversion, journal d'audit, exports).
- Un connecteur wallet **EIP-1193 en lecture seule** : adresse, réseau, solde natif. Aucune signature, aucune transaction.
- **Deux modes** : « Simulation » (valeurs fictives) et « Réel » (uniquement les données renvoyées par le réseau, en lecture seule).
- Une interface **bilingue FR/EN** avec métadonnées SEO, données structurées et image sociale.
- Un **modèle de croissance par scouts** : la valeur créée pour la plateforme, jamais une rémunération individuelle.
- Un **générateur de portefeuilles de cycle** en simulation : identifiants déterministes calculés en SHA-256, dérivation expliquée pas à pas, exports JSON et CSV, sans aucune clé privée ni adresse réelle.
- Un **journal d'exécution** exportable en JSON et CSV.

## Ce que ce n'est pas

- Ce n'est pas un placement, ni un produit financier, ni un revenu. Les montants en mode simulation sont fictifs et n'ont aucune valeur marchande.
- Ce n'est pas un portefeuille : le site ne détient ni clé privée ni fonds.
- Ce n'est pas un système de parrainage rémunéré : le modèle de scouts n'implique ni commission de recrutement ni structure multi-niveaux.

## Fonctionnalités

| Domaine | Détail |
| --- | --- |
| Modes | Bascule instantanée Simulation / Réel, état mémorisé |
| Wallet | `eth_requestAccounts`, `eth_chainId`, `eth_getBalance`, `eth_blockNumber` — lecture seule |
| Réseaux | Ethereum, Sepolia, Polygon, Arbitrum, OP Mainnet, BNB Chain, Base |
| Simulation | Prix de base, coefficient de palier, seuil d'auto-conversion, cadence, paliers |
| Données | Journal horodaté, export JSON/CSV généré dans le navigateur |
| International | FR/EN, sélecteur de langue, `?lang=en`, métadonnées localisées |
| Accessibilité | Lien d'évitement, focus visible, `aria-pressed`, `aria-live`, `prefers-reduced-motion` |
| Sécurité | CSP stricte, aucune ressource tierce, validation et bornage des entrées, échappement du journal |

## Démarrage local

```bash
git clone https://github.com/elbrirchi47-cmd/simulateur-connecte-illimite.git
cd simulateur-connecte-illimite
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

Le site s'ouvre aussi directement en `file://` : aucune requête réseau n'est nécessaire.

## Tests

```bash
npm ci
npm test
```

La suite couvre 26 scénarios : autoportance du fichier, parité des traductions FR/EN, cohérence des identifiants, absence d'origine tierce, démarrage sans erreur, moteur de simulation, pause/reprise, bascule des deux modes, changement de langue, restauration d'état et rejet des valeurs corrompues, modèle de scouts, absence de wallet, échappement des erreurs, lecture on-chain vérifiant qu'aucune méthode de signature ou d'envoi n'est jamais appelée, et générateur de cycles vérifié contre SHA-256 de référence.

## Structure

```
index.html                 # application complète (HTML + CSS + JS, sans dépendance)
manifest.webmanifest       # installation PWA légère
og-image.png               # image sociale 1200×630
icon-*.png                 # icônes d'application
robots.txt, sitemap.xml    # indexation
404.html                   # page d'erreur
tests/test.mjs             # suite de tests (jsdom)
SECURITY.md                # modèle de menace et signalement
STRATEGY.md                # stratégie de plateforme et de diffusion
PROMOTION.md               # kit de diffusion prêt à publier (FR/EN)
CONTRIBUTING.md            # règles de contribution
CHANGELOG.md               # journal des versions
.github/                   # modèles de tickets, de pull request, CI
```

## Personnalisation

- **Couleurs** : variables CSS dans `:root` (`--accent`, `--surface`, `--ok`…).
- **Textes et traductions** : objet `I18N` dans le script ; les tests échouent si une clé manque dans une langue.
- **Réseaux** : objet `CHAINS` (nom, symbole, décimales).
- **Rythme** : constante `TICK_MS` et plafonds `MAX_CYCLES`, `MAX_LOGS`.

## Sécurité

Voir [SECURITY.md](SECURITY.md). En résumé : CSP stricte, aucun script tiers, aucune télémétrie, wallet strictement en lecture seule, entrées bornées et journal échappé.

## Stratégie

Voir [STRATEGY.md](STRATEGY.md) pour le positionnement, la boucle de croissance par scouts, le plan de diffusion internationale, les indicateurs et les risques. Les textes prêts à publier sont dans [PROMOTION.md](PROMOTION.md).

## English

An open-source, serverless educational demo: it simulates a fictional "unlimited" valuation locally and connects a wallet in **read-only** mode (address, network, native balance — no signature, no transaction). Two modes are available: *Simulation* (fictional values) and *Real* (on-chain data only). Bilingual FR/EN, strict CSP, no third-party requests, no telemetry. Nothing here is an investment or a source of income. Run `npm test` for the automated suite.

## Licence

MIT — voir [LICENSE](LICENSE).
