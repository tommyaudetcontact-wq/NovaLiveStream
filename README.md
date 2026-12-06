# Nova Live Stream

Copie dédiée au live de Nova, issue du dépôt original uno (commit f1bed3c). Le dépôt original reste inchangé.

## Adresses
- Joueurs et hôte : https://tommyaudetcontact-wq.github.io/NovaLiveStream/
- Régie : https://tommyaudetcontact-wq.github.io/LiveStreamMetaverse/

## Jouer avec les viewers
1. Dans la régie, choisir Nova et créer le salon sur l’écran partagé.
2. Scanner son QR sur un téléphone : chaque joueur reçoit uniquement sa main. Le streamer rejoint aussi sur son téléphone.
3. Jusqu’à 32 joueurs, streamer inclus. L’hôte arbitre et reste ouvert; les manches et règles sont celles de Nova.
4. Les dons continuent dans la régie et restent en réserve pour les autres modes; ils ne changent pas les cartes.

## Publication
GitHub Pages : Settings > Pages > GitHub Actions. Le workflow publie public/ sur main.

## Séparation
Sessions et identifiants réseau sont séparés de l’original. Le QR utilise toujours cette adresse publique, même si l’hôte est affiché dans la régie locale. Aucune clé de don ni main privée n’est envoyée à la régie par le pont d’intégration. Le mot de passe fixe du projet source est remplacé par le jeton privé de l’hôte pour les commandes distantes.

## Réseau
PeerJS/WebRTC relie directement les téléphones à l’hôte. Certains réseaux mobiles ou NAT restrictifs nécessitent un relais TURN, qui n’est pas fourni. La limite de 32 joueurs est testée en simulation; les réseaux et téléphones réels doivent être essayés.

## Tests
Node 24 : node --test
