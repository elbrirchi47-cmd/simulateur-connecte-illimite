# Stratégie de plateforme

Ce document décrit la trajectoire prévue pour le projet : ce qu'il est, à qui il s'adresse, comment il grandit et comment la valeur circule. Il est public, versionné et discutable via une *issue*.

## 1. Résumé exécutif

Le projet est un **démonstrateur pédagogique** : il rend visible le fonctionnement d'une valorisation « illimitée » et le fait sans jamais exposer l'utilisateur à un risque financier. Sa croissance ne repose pas sur la promesse d'un gain, mais sur trois actifs vérifiables : un code lisible, une pédagogie utile et une diffusion documentée.

## 2. Positionnement

| Question | Réponse |
| --- | --- |
| Catégorie | Outil éducatif open source (Web3, littératie financière) |
| Public 1 | Curieux et étudiants qui veulent comprendre les mécaniques de valorisation |
| Public 2 | Développeurs qui cherchent un exemple propre d'intégration EIP-1193 en lecture seule |
| Public 3 | Enseignants et formateurs cherchant un support de cours sans risque |
| Promesse | Comprendre en cinq minutes ce que ces systèmes font réellement |
| Anti-promesse | Aucun rendement, aucun placement, aucun parrainage rémunéré |

La crédibilité vient d'un choix contre-intuitif : le site refuse de promettre. C'est ce qui le distingue des pages qui promettent beaucoup.

## 3. Les quatre piliers

1. **Confiance vérifiable.** Code source public, licence MIT, aucun serveur, aucune collecte. Ce qui est affirmé peut être inspecté.
2. **Valeur pédagogique.** Le mécanisme est montré, pas vendu : formule affichée, paliers visibles, journal d'audit, exports.
3. **Diffusion internationale.** Interface bilingue dès le premier jour, métadonnées structurées, contenus indexables, messages adaptés par canal.
4. **Boucle de scouts.** Des contributeurs motivés par l'utilité et la reconnaissance, pas par une commission.

## 4. Boucle de valeur

```
Un scout documente un cas d'usage
        ↓
Il le partage (article, fil, vidéo, cours)
        ↓
De nouveaux utilisateurs arrivent et comprennent le mécanisme
        ↓
Ils signalent des frictions, proposent des améliorations
        ↓
La plateforme devient plus claire et plus crédible
        ↓
De nouveaux scouts rejoignent parce que le projet fait référence
```

La valeur créée est **collective** : contenu, confiance, qualité du code. Elle ne se distribue pas en argent, ce qui la rend compatible avec un projet sans chiffre d'affaires et sans risque réglementaire.

## 5. Programme de scouts

Un scout est un contributeur qui relie le projet à son propre public. Le programme est volontairement simple et non rémunéré.

**Ce qu'un scout fait**
- documenter un cas d'usage réel (cours, atelier, article, démonstration) ;
- partager un lien contextualisé, jamais un message trompeur ;
- remonter les incompréhensions observées chez son public ;
- proposer une amélioration concrète du contenu ou du code.

**Ce qu'un scout reçoit**
- mention publique dans `CONTRIBUTORS` et dans les notes de version ;
- accès anticipé aux évolutions et droit de regard sur la feuille de route ;
- priorité sur les réponses aux *issues* qu'il ouvre.

**Ce qu'un scout ne reçoit jamais** : commission, pourcentage, paiement par recrutement, récompense liée au nombre de personnes amenées. Aucune structure multi-niveaux. Cette règle est structurante : elle protège les utilisateurs et la réputation du projet.

**Mesure du modèle.** Le bloc « Réseau de scouts » de la page calcule une portée, un nombre de participants et une valeur créée **fictive** pour le système. Ces chiffres servent à discuter d'un ordre de grandeur, pas à promettre un résultat.

**Anti-abus.** Un scout qui présente le site comme un placement, masque la mention de simulation ou promet un gain est retiré du programme. Le signalement se fait par *issue*.

## 6. Diffusion internationale

**Principe.** Un canal, un message, une preuve. On n'annonce pas « gagnez de l'argent », on montre « voici comment ce mécanisme se calcule ».

| Canal | Message | Format |
| --- | --- | --- |
| GitHub | Référence technique, intégration EIP-1193 propre | README, releases, topics |
| LinkedIn | Pédagogie financière, esprit critique | Post court + capture |
| X / Mastodon | Le mécanisme en une image | Fil de 4 messages |
| Reddit (r/ethdev, r/webdev) | Retour d'expérience technique | Post honnête, sans promotion |
| Hacker News | Outil open source sans dépendance | *Show HN* factuel |
| Product Hunt | Démonstrateur éducatif | Fiche + galerie |
| Écoles et meetups | Support de cours prêt à l'emploi | Slides + lien |

**Calendrier 90 jours**

- Jours 1–15 : dépôt public, page en ligne, métadonnées, image sociale, recherche de indexation.
- Jours 16–45 : trois contenus de fond (un par public), publication LinkedIn et X, réponse aux communautés techniques.
- Jours 46–75 : lancement *Show HN* et Product Hunt, premiers scouts recrutés sur la base de contributions réelles.
- Jours 76–90 : rapport public (trafic, contributions, enseignements), arbitrage de la phase suivante.

**Localisation.** Le français est la langue de référence, l'anglais la langue de diffusion. Toute nouvelle page de contenu doit exister dans les deux langues ; le sélecteur `?lang=en` permet de partager directement la version anglaise.

## 7. Indicateurs

Par ordre de priorité :

1. **Compréhension** — part des visiteurs qui activent le mode Réel ou lisent la FAQ.
2. **Contribution** — *issues*, *pull requests* et cas d'usage documentés par mois.
3. **Diffusion** — sources de trafic et taux de rebond par canal.
4. **Crédibilité** — citations du projet dans des contenus tiers.

**Contrainte assumée.** Le site n'embarque aucune télémétrie : c'est un argument de confiance, donc une limite de mesure. Trois options, à trancher explicitement :

- **Aucune mesure** — cohérence maximale, pilotage à l'aveugle.
- **Mesure côté hébergeur** — statistiques agrégées de GitHub, plus la *Search Console* du propriétaire du domaine.
- **Mesure respectueuse de la vie privée** — un outil sans cookie, ce qui impose de mettre à jour les mentions « aucune télémétrie » du site.

Tant que ce choix n'est pas fait, aucune mesure n'est ajoutée.

## 8. Gouvernance et conformité

- **Pas de produit financier.** Aucun token émis, aucune promesse de rendement, aucune sollicitation d'investissement.
- **Mentions systématiques.** Chaque montant simulé porte une marque explicite de fictivité.
- **Données personnelles.** Aucune collecte, aucun cookie, aucun compte. L'état du simulateur reste dans le stockage local du navigateur et se supprime d'un clic.
- **Accessibilité.** Navigation clavier, contrastes, `aria-live`, respect de `prefers-reduced-motion`.
- **Transparence.** Feuille de route, journal des versions et discussions publiques.

## 9. Risques et parades

| Risque | Parade |
| --- | --- |
| Confusion avec une arnaque financière | Mention de simulation en tête de page, dans les métadonnées et dans chaque message de diffusion |
| Dérive du programme de scouts vers du parrainage | Règle « aucune commission » inscrite publiquement, retrait en cas de manquement |
| Message dilué par la multiplication des canaux | Trois messages, trois publics, un seul angle : la pédagogie |
| Dépendance à un canal | Chaque contenu renvoie au dépôt, actif indépendant du canal |
| Abandon du projet | Tout est statique et documenté : le dépôt reste utilisable sans maintenance |

## 10. Feuille de route

- **Phase 1 — Publier.** Dépôt public, licence MIT, page hébergée, métadonnées SEO, image sociale.
- **Phase 2 — Prouver.** Tests automatisés, guide de sécurité, politique de contribution, journal des versions.
- **Phase 3 — Diffuser.** Kit de lancement bilingue, publications ciblées, réponses aux communautés, suivi des sources.
- **Phase 4 — Animer.** Programme de scouts avec objectifs mesurables et rapport public mensuel.

## 11. Actions réservées au propriétaire des comptes

Certaines étapes supposent un accès qui n'appartient qu'au mainteneur : validation du domaine dans la *Search Console*, création des comptes de publication, dépôt d'une fiche Product Hunt, réponse aux messages des communautés. Le dépôt fournit les contenus prêts à l'emploi ; la publication reste une décision humaine.
