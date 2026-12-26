# Contribuer

Merci de l'intérêt porté au projet. Ce dépôt est volontairement simple : un fichier `index.html` autonome, une suite de tests, de la documentation. Les contributions les plus utiles sont celles qui rendent le mécanisme plus clair ou le code plus sûr.

## Avant de commencer

- Ouvrez une *issue* pour discuter d'un changement de fond avant d'écrire du code.
- Pour une faille de sécurité, n'ouvrez pas d'*issue* publique : voir [SECURITY.md](SECURITY.md).
- Le projet est pédagogique. Toute contribution qui présente le site comme un placement, un revenu ou un parrainage rémunéré sera refusée.

## Environnement

```bash
git clone https://github.com/elbrirchi47-cmd/simulateur-connecte-illimite.git
cd simulateur-connecte-illimite
npm install
npm test
python3 -m http.server 8080   # pour ouvrir http://localhost:8080
```

Aucune dépendance n'est nécessaire pour faire tourner le site : `jsdom` ne sert qu'aux tests.

## Règles techniques

1. **Aucune ressource tierce.** Pas de CDN, pas de police distante, pas de script analytique. La page doit fonctionner hors ligne et en `file://`.
2. **Aucune dépendance à l'exécution.** Le site reste un fichier autonome.
3. **Toute chaîne visible passe par l'objet `I18N`.** Une clé doit exister en français et en anglais, sinon les tests échouent.
4. **Toute valeur venue de l'extérieur est validée et bornée.** Le stockage local et les messages d'erreur d'un wallet sont traités comme non fiables.
5. **Le wallet reste en lecture seule.** Aucune méthode de signature ou d'envoi de transaction ne doit être introduite.
6. **Accessibilité.** Conserver la navigation clavier, les libellés explicites, `aria-live` et le respect de `prefers-reduced-motion`.

## Processus

1. Créez une branche : `git switch -c fix/description-courte`.
2. Faites des commits atomiques, au message à l'impératif.
3. Vérifiez `npm test` : les 26 scénarios doivent passer.
4. Ouvrez une *pull request* en expliquant le problème résolu, pas seulement la modification.
5. Si l'interface change, joignez une capture en français et en anglais.

Une revue vise une première réponse sous sept jours. Les propositions incomplètes sont bienvenues si l'intention est claire : mieux vaut une discussion tôt qu'un travail perdu.

## Signaler un problème d'affichage

Précisez le navigateur, la version, la langue, le mode (Simulation ou Réel) et, si possible, une capture. Un rapport reproductible vaut mieux qu'une description longue.
