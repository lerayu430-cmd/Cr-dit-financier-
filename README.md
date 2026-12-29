# Credit financier

Prototype de site web de simulation et de demande de crédit en euros, avec prise en charge des prêts personnels et professionnels.

## Contenu

- `credit-financier.html` : application web autonome (HTML, CSS et JavaScript).
- Simulateur de mensualités avec montant, durée et taux annuel indicatif.
- Formulaire de demande de prêt personnel ou professionnel.
- Tableau de bord de démonstration pour consulter les demandes et modifier leur statut.
- Export CSV des demandes enregistrées.

## Lancer le site

1. Téléchargez `credit-financier.html`.
2. Ouvrez le fichier dans un navigateur récent (Chrome, Firefox, Edge ou Safari).
3. Utilisez l'onglet **Espace client** pour effectuer une simulation ou enregistrer une demande.
4. Utilisez l'onglet **Administration (démo)** pour consulter les demandes enregistrées sur ce navigateur.

Aucune installation ni compilation n'est nécessaire.

## Stockage et limites

Cette version est une démonstration côté navigateur. Les demandes sont enregistrées dans le `localStorage` du navigateur utilisé. Elles ne sont pas envoyées à un serveur et ne sont pas partagées entre appareils ou navigateurs. Les données peuvent être effacées par la suppression des données du navigateur.

Le tableau de bord d'administration n'est pas protégé par une authentification. Les statuts « Acceptée » et « Refusée » sont uniquement des changements de démonstration : ils ne constituent pas une décision de crédit réelle.

**N'utilisez pas cette version pour collecter des données personnelles sensibles ou gérer de vrais prêts.** N'y saisissez pas de mots de passe, de données bancaires ou de pièces d'identité.

## Pour une mise en production

Avant tout usage réel, il faut notamment :

- mettre en place un backend et une base de données sécurisés ;
- ajouter une authentification et des rôles administrateur/client ;
- chiffrer les données sensibles et sécuriser les communications HTTPS ;
- définir les durées de conservation, les droits des personnes et les mesures de protection des données ;
- faire vérifier les obligations légales, réglementaires et les autorisations nécessaires à l'activité de crédit dans les pays concernés ;
- définir les taux, frais, conditions contractuelles et procédures d'évaluation de manière transparente et conforme.

## Personnalisation

Le nom affiché est **Credit financier** et la devise utilisée est l'euro (EUR). Le contenu, les couleurs et les paramètres de simulation peuvent être modifiés directement dans `credit-financier.html`.

## Licence

Aucune licence spécifique n'est fournie avec ce prototype. Définissez une licence avant toute redistribution ou exploitation commerciale.
