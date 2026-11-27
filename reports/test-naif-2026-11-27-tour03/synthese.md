# Synthèse — tour 03 (2026-11-27), version testée 3284094 (reprise du tour 02 : bascule 1977/2027 en questions, étapes suivantes allégées, verdicts d'alerte par les mots, D6 porté)

Un seul tour (brief du 27/11) : rien n'est corrigé après le tour. Chaque ligne porte « non retenu pour ce tour » ; « à corriger » dans la raison = défaut réel à traiter si l'éditeur ouvre une suite.

## Notes

| Testeur | Persona / cas | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Sabine, 45 ans, vend la maison de 1968 (Pflicht + Hausverkauf, Bauantrag vor 1977) | 6 | 6 | 8 |
| 2 | Jonas, 24 ans, offre à 59 €, maison de 1990 (Kosten) | 8 | 8 | 7 |
| 3 | Werner, 61 ans, Ausweis 09/2016 + façade 42 000 € | 7 | 7 | 8 |
| **Moyenne** | | **7,0** | **7,0** | **7,7** |

Tour 02 : 6,7 / 6,7 / 7,7 ; tour 01 : 7,0 / 7,3 / 7,0. Aucune note sous 6, chaque moyenne à 7 ou plus : **validé**.

## Difficultés

| # | Difficulté | Testeur(s) | Décision |
|---|---|---|---|
| 1 | « Maintenant ou janvier ? » : les deux prix sont donnés (300–500 € / 50–120 €, 180 à 450 € de moins) mais le site ne dit pas quoi faire selon la date de l'annonce ; « Bestellen Sie den Ausweis jetzt » (Hausverkauf) semble contredire l'économie de janvier | 1 | non retenu pour ce tour — à corriger : tourner la phrase selon la date de l'annonce (« Inserat noch 2026: Bedarfsausweis jetzt ; Inserat ab Januar: Verbrauchsausweis ab 1.1.2027 »), retirer « jetzt » dans ce cas |
| 2 | Le choix « Zeitpunkt » (2026 / 2027) reste dans « Genauer rechnen » alors qu'il change le prix | 1 | non retenu pour ce tour — à corriger avec le n° 1 (champ `decisif`, libellé « Wann erscheint Ihr Inserat? ») |
| 3 | Verdicts d'alerte (« Achtung: abgelaufen », « Vorsicht: sehr günstig ») en vert, couleur du « OK » ; « Vorsicht » alors que 59 € est dans la fourchette ADAC | 2, 3 | non retenu pour ce tour — couleur de `[data-reponse]` fixée par la trame (MiniSim) : défaut de factory, changement d'aspect = maquette à valider ; mots : la ligne sous le titre pourrait réunir « im ADAC-Rahmen, aber unter 70 € » |
| 4 | Energieberater obligatoire seulement dans « Details » (façade) | 3 | non retenu pour ce tour — à corriger : le remettre en une ligne courte en tête de l'étape suivante (« 1. Energieberater beauftragen (Pflicht) ») : l'allègement est allé un cran trop loin |
| 5 | Accueil centré sur la validité : la vendeuse sans Ausweis ne s'y reconnaît pas ; pas d'accès direct « Brauche ich einen? / Ist mein Preis fair? » ; pas de passerelle Ausweis → subvention | 1, 2, 3 | non retenu pour ce tour — structure de l'accueil (consigne : ne pas y toucher) ; maquette d'abord |
| 6 | « Wände, Dach und Fenster auf dem Wärmeschutz-Stand von 1977 … ? » incompris (sauvé par « Nein / weiß nicht ») | 1 | non retenu pour ce tour — à corriger : libellé plus simple, sans changer la règle (§ 80 Abs. 3 GModG) |
| 7 | « Eins davon ist Pflicht » ambigu (une des questions, ou photos / visite ?) | 2 | non retenu pour ce tour — à corriger : « Fotos oder Besuch: eins von beiden muss sein » |
| 8 | Hausverkauf : réponses de la page Pflicht non reprises ; « Wohnungen » en boutons sur une page, en chiffre sur l'autre ; « Endenergiewert, Energieträger » ; bloc « Für den Käufer » encore lu comme une tâche | 1 | non retenu pour ce tour — à corriger : clés `remember` communes, mots simples dans l'étape 1, bloc acheteur en « Nur zur Info » |
| 9 | Exemple de l'accueil (1972, 140 m², façade) cite des données non demandées ; « Beispiel: Unser Beispiel: » en double dans le texte déplié | 3 | non retenu pour ce tour — à corriger : doublon du libellé d'exemple dans le résumé (`<Exemple>` + texte) |
| 10 | 6.900 € avec Fahrplan sans coût du Fahrplan ni lien ; « größere Änderung » : la façade rend-elle l'Ausweis caduc ? | 3 | non retenu pour ce tour — à corriger : lien vers la page Sanierungsfahrplan dans la ligne ; la question « größere Änderung » demande une source lue avant toute phrase |
| 11 | Sigles et anglais dans les textes sous l'outil (GModG, BGBl., KfW 261, iSFP, WPB, U-Wert) | 2, 3 | non retenu pour ce tour — déjà au tour 02 ; développer à la première apparition |
| 12 | « Grund: Verkauf, Vermietung oder Neubau » générique alors que « Verkaufen » est choisi | 1 | non retenu pour ce tour — à corriger : motif propre au choix |

## À garder (cité par les testeurs)
Réponse nette « Für Ihr Haus: bis 31.12.2026 nur ein Bedarfsausweis … 180 € bis 450 € weniger » ; « Für Ihr Haus: Sie haben die Wahl » ; question 1977 qui disparaît pour une maison de 1990 ; « Wohnen Sie selbst darin … Dann müssen Sie nichts tun » ; étape façade avec la clause entre guillemets ; « BAFA (Bundesamt, das zahlt) » ; « Nein / weiß nicht » ; trio 4.500 € / 37.500 € / plafond 30.000 €.
