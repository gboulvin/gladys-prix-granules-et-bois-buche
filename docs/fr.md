# Prix granulés et bois bûche

Indice de prix des granulés de bois (Propellet / ADEME) pour suivre le coût du chauffage bois

## Installation

Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes, cherchez **Prix granulés et bois bûche** et cliquez sur **Installer**.

## Configuration

Ouvrez l'onglet **Configuration**. Le seul réglage est l'intervalle de rafraîchissement (6 heures par défaut : l'indice change une fois par trimestre). Le bouton **Tester la source Propellet** vérifie que l'indice est lisible. Ni compte ni clé d'API. Le service est uniquement cloud et couvre la France.

## Appareils

Lancez la recherche d'appareils et ajoutez **Propellet pellet price index**. Il a un capteur par prix, en euros TTC, avec historique : vrac (€/t), sac de 15 kg, palette, et coût de l'énergie par kWh en sac et en vrac. Les valeurs viennent de l'indice national trimestriel publié par Propellet avec le CEEB ; le bois bûche n'est pas encore couvert.

## Scènes et tableaux de bord

- Déclencheur **Nouvel indice de prix des granulés** : émis quand l'indice d'un nouveau trimestre apparaît. Variables : période, prix en vrac, prix du sac, prix en vrac précédent.
- Action **Actualiser les prix des granulés** : lit l'indice maintenant. Sorties : période, prix en vrac, prix du sac.
- Widget **Prix des granulés** : prix en direct et bouton d'actualisation.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez un ticket sur le [dépôt GitHub](https://github.com/gboulvin/gladys-prix-granules-et-bois-buche/issues).
