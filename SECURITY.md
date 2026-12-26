# Politique de sécurité

## Périmètre

Ce projet est un site statique : un fichier `index.html` autonome, sans serveur, sans base de données et sans API maison. La surface d'attaque est donc volontairement réduite à trois éléments : le navigateur de l'utilisateur, le fournisseur de wallet injecté (`window.ethereum`) et l'hébergement statique.

## Garanties

- **Aucune transaction.** Le code n'appelle jamais `eth_sendTransaction`, `eth_sign`, `personal_sign`, `eth_signTypedData` ni aucune méthode d'approbation de dépense. Seules des lectures sont effectuées : `eth_requestAccounts`, `eth_chainId`, `eth_getBalance`, `eth_blockNumber`.
- **Aucune clé privée.** Le projet ne demande, ne stocke et ne transmet aucune clé, aucun mot de passe et aucune phrase de récupération.
- **Aucune ressource tierce.** Pas de CDN, pas de police distante, pas de script analytique, pas d'iframe. Une politique de sécurité du contenu stricte est déclarée dans la page : `default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-ancestors 'none'`.
- **Aucune collecte.** Pas de cookie, pas de télémétrie, pas de compte. L'état du simulateur reste dans le stockage local du navigateur.
- **Aucune dépendance à l'exécution.** Le site fonctionne hors ligne, y compris en `file://`. Les seules dépendances sont des outils de développement (`jsdom` pour les tests).

## Modèle de menace

| Menace | Traitement |
| --- | --- |
| Injection de script (XSS) | Aucune donnée distante rendue en HTML ; le journal est échappé caractère par caractère ; la CSP bloque les scripts non déclarés |
| Message d'erreur malveillant renvoyé par un wallet | Tronqué, puis échappé avant affichage ; couvert par un test dédié |
| Falsification du stockage local | Toutes les valeurs restaurées sont converties, bornées et typées ; les entrées invalides retombent sur les valeurs par défaut |
| Détournement de clic (*clickjacking*) | `frame-ancestors 'none'` et absence de cadre autorisé |
| Fuite de référent vers un tiers | `referrer` limité à l'origine et aux liens sortants marqués `noopener noreferrer` |
| Dépendance compromise | Aucune dépendance chargée par la page ; `jsdom` n'est utilisé qu'en développement, sans accès réseau |
| Confusion avec un produit financier | Mentions de simulation explicites, aucun appel à l'investissement |

## Limites connues

- La CSP est déclarée par balise `meta` : un hébergement statique ne permet pas d'en-têtes personnalisés. Un déploiement derrière un serveur capable d'envoyer des en-têtes HTTP devrait reprendre les mêmes directives, avec des empreintes `sha256` plutôt que `'unsafe-inline'`.
- Le site dépend du fournisseur de wallet installé par l'utilisateur. Une extension malveillante peut mentir sur les données qu'elle renvoie ; c'est une limite du modèle EIP-1193, pas du site.
- Aucun audit de sécurité externe n'a été réalisé à ce jour. Le code reste court et lisible pour permettre une revue indépendante.

## Signalement

Merci de ne pas ouvrir d'*issue* publique pour une vulnérabilité. Utilisez l'onglet **Security → Report a vulnerability** du dépôt (avis privé) en précisant :

1. la description du problème et son impact ;
2. les étapes de reproduction ;
3. la version ou le commit concerné ;
4. une proposition de correction si vous en avez une.

Une première réponse est visée sous sept jours. Une correction est publiée avec mention du rapporteur, sauf demande contraire.

## Hors périmètre

- Absence de garantie sur les données renvoyées par un wallet ou un nœud RPC.
- Contenus de sites tiers liés depuis la page.
- Ingénierie sociale visant les utilisateurs du projet.
- Défauts propres au navigateur ou à l'extension de wallet.
