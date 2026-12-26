# Kit de diffusion

Textes prêts à publier, en français et en anglais. Chaque message renvoie à la page, jamais à une promesse de gain. Adapter le ton à votre voix, garder les garde-fous.

**Lien de référence :** https://elbrirchi47-cmd.github.io/simulateur-connecte-illimite/

## Règles à ne jamais enfreindre

1. Ne jamais présenter le site comme un placement, une opportunité de revenu ou un moyen de gagner de l'argent.
2. Toujours préciser qu'il s'agit d'une simulation pédagogique, sans transaction réelle.
3. Ne jamais promettre de rendement, même « pour l'exemple ».
4. Ne pas solliciter de recrutement : le programme de scouts n'est pas rémunéré.
5. Corriger publiquement toute reprise erronée du message.

## LinkedIn — français

> La plupart des pages qui promettent une « valorisation illimitée » demandent de faire confiance. Celle-ci fait l'inverse : elle montre le calcul.
>
> J'ai publié un simulateur pédagogique open source. Il reproduit une mécanique de valorisation par paliers, affiche la formule, journalise chaque cycle et permet d'exporter les données. Le wallet peut être connecté, mais uniquement en lecture seule : adresse, réseau, solde. Aucune signature, aucune transaction, aucun euro engagé.
>
> Deux modes : « Simulation » pour les valeurs fictives, « Réel » pour les seules données renvoyées par le réseau.
>
> L'objectif n'est pas de vendre quoi que ce soit. C'est de rendre lisible ce que ces systèmes font vraiment — et de donner aux formateurs un support de cours sans risque.
>
> Code, tests et méthodologie : [lien]

## LinkedIn — english

> Most pages promising an “unlimited valuation” ask for trust. This one does the opposite: it shows the maths.
>
> I published an open-source educational simulator. It reproduces a tiered valuation mechanic, displays the formula, logs every cycle and lets you export the data. A wallet can be connected, but strictly read-only: address, network, balance. No signature, no transaction, no money at stake.
>
> Two modes: “Simulation” for fictional values, “Real” for network data only.
>
> The point is not to sell anything. It is to make these mechanics readable, and to give teachers a risk-free teaching aid.
>
> Code, tests and methodology: [link]

## X / Mastodon — fil de 4 messages (français)

> 1/ Une « valorisation illimitée », ça marche comment ? J'ai publié un simulateur open source qui montre le calcul au lieu de le promettre. [lien]
>
> 2/ Le principe : une formule affichée, des paliers visibles, un journal d'audit, des exports. Tout est calculé dans votre navigateur, rien n'est envoyé.
>
> 3/ Le wallet se connecte en lecture seule : adresse, réseau, solde. Aucune signature, aucune transaction. Le mode « Réel » n'affiche que ce que le réseau répond.
>
> 4/ C'est pédagogique, pas un placement. Aucun gain, aucune promesse. Code MIT, tests automatisés, documentation de sécurité incluse.

## X — 4-post thread (english)

> 1/ How does an “unlimited valuation” actually work? I published an open-source simulator that shows the maths instead of promising it. [link]
>
> 2/ The design: a visible formula, explicit tiers, an audit log, data exports. Everything is computed in your browser, nothing is sent.
>
> 3/ The wallet connects read-only: address, network, balance. No signature, no transaction. “Real” mode only displays what the network returns.
>
> 4/ It is educational, not an investment. No earnings, no promises. MIT licence, automated tests, security documentation included.

## Reddit — r/ethdev (english)

> **Show: a read-only EIP-1193 demo with a strict CSP and no dependencies**
>
> I built a single-file educational demo that connects a wallet in read-only mode (eth_requestAccounts, eth_chainId, eth_getBalance, eth_blockNumber) and simulates a fictional valuation engine next to it, so the contrast between “real chain data” and “invented numbers” is visible.
>
> Technical choices worth a look: strict CSP declared in a meta tag (static hosting, so no headers), no third-party requests at all, log output escaped character by character, restored localStorage values clamped and type-checked, and a jsdom suite that asserts the code never calls eth_sendTransaction or any signing method.
>
> The app is bilingual FR/EN with an i18n key-parity test. Happy to hear where the CSP approach could be tightened further. [link]

## Hacker News — Show HN

> **Show HN: Open-source simulator that shows how “unlimited valuation” schemes compute**
>
> Single HTML file, no dependencies, no network requests. Connects MetaMask read-only to display real chain data next to a fictional valuation engine, so the difference is obvious. Includes an audit log, JSON/CSV export, two modes (simulation / real), FR/EN interface, and a test suite that asserts no signing or transaction method is ever called.
>
> It is deliberately not an investment product and says so on every screen. I built it because explaining these mechanics with words alone rarely lands. Feedback welcome, especially on the CSP setup for static hosting. [link]

## Product Hunt

> **Simulateur Connecté Illimité** — Understand “unlimited” valuation models without risking a cent.
>
> An open-source educational demo: a fictional valuation engine side by side with real, read-only on-chain data. No transaction, no tracking, no dependencies.

## Enseignants et formateurs — courriel type

> Objet : Un support de cours gratuit pour expliquer les mécanismes de valorisation
>
> Bonjour,
>
> Je mets à disposition un simulateur pédagogique open source qui rend lisible le fonctionnement d'une valorisation par paliers : formule affichée, cycles journalisés, exports de données, et connexion wallet en lecture seule.
>
> Aucun compte, aucune donnée collectée, aucun risque financier : tout est calculé dans le navigateur de l'étudiant. Le site fonctionne hors ligne et peut être projeté en cours.
>
> Si cela vous est utile, je serais preneur de vos retours sur les notions qui restent floues pour vos élèves.
>
> [lien]

## Mesure de la diffusion

Le site n'embarque aucune télémétrie. Trois sources restent disponibles sans modifier ce choix : les statistiques du dépôt (vues, clones, étoiles), la *Search Console* du propriétaire du domaine, et les référents que les personnes mentionnent spontanément.

Si un outil de mesure sans cookie est ajouté plus tard, les mentions « aucune télémétrie » du site et de `SECURITY.md` devront être mises à jour dans le même commit.
