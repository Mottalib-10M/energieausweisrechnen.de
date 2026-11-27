# Synthèse — tour 01 (2026-11-27), version testée 2d46d34

Un seul tour (consigne de l'éditeur du 26/11 au soir) : rien n'est corrigé après le tour. Chaque ligne porte « non retenu pour ce tour » ; « à corriger » dans la raison = défaut réel à traiter si l'éditeur ouvre une suite.

## Notes

| Testeur | Persona / cas | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Sabine, 45 ans, vend la maison de 1968 (Pflicht + Hausverkauf) | 6 | 7 | 7 |
| 2 | Jonas, 24 ans, offre à 59 € (Kosten) | 7 | 8 | 7 |
| 3 | Werner, 61 ans, Ausweis 09/2016 + façade 42 000 € | 8 | 7 | 7 |
| **Moyenne** | | **7,0** | **7,3** | **7,0** |

Aucune note sous 6, chaque moyenne à 7 : seuil de l'éditeur atteint.

## Difficultés

| # | Difficulté | Testeur(s) | Décision |
|---|---|---|---|
| 1 | Maison d'avant 1978 : faire l'Ausweis en décembre 2026 (Bedarfsausweis, 300–500 €) ou en janvier 2027 (Verbrauchsausweis, 50–120 €) change le type et le prix ; l'information n'est que sur « Welcher Ausweis », pas sur Pflicht, Hausverkauf ni Kosten | 1, 2 | non retenu pour ce tour — à corriger : question « Baujahr vor 1978? » ou lien direct dans le résultat de Hausverkauf et de Kosten (fait de droit déjà sourcé sur la page 08) |
| 2 | Façade : 4 500 € affichés alors que le texte dit 15 % (15 % de 42 000 = 6 300) ; le plafond de 30 000 € n'est pas dans le résultat | 3, 2 | non retenu pour ce tour — à corriger : ligne « Förderfähig: 30.000 € (Höchstgrenze) » dans le résultat |
| 3 | Kosten : « Auffällig billig » alors que 59 € est dans « Üblicher Rahmen 50 € – 120 € » | 2 | non retenu pour ce tour — à corriger : verdict nuancé (« unter 70 € genau prüfen ») ou fourchette et seuil alignés |
| 4 | Le texte sous l'outil reprend les chiffres de l'exemple (140 m², 38 000 € → 6 100 €, 9 700 €) juste sous le résultat du testeur | 1, 3 | non retenu pour ce tour — à corriger : préfixer « Zum Vergleich, unser Beispielhaus (mit Fahrplan): » |
| 5 | Pas d'option « pas encore d'Ausweis » (accueil, Hausverkauf « Ausweis ausgestellt ») | 1, 2 | non retenu pour ce tour — à corriger : choix « Noch keiner » / lien « Ich habe noch keinen Ausweis → » |
| 6 | Résultat Hausverkauf : « avant l'annonce » implicite (« 1. Inserat: Art, Endenergiewert… ») ; « Schritte für Sie 3 » avec une 4ᵉ ligne pour l'acheteur | 1 | non retenu pour ce tour — à corriger : « Vor dem Inserat: Ausweis besorgen » et ligne acheteur sortie du bloc |
| 7 | Jargon et sigles dans les résultats : bußgeldbewehrt, Gesetzlicher Anlass, unverzüglich, Förder-Vorbehalt, BAFA, GModG, iSFP, WPB, U-Wert, « Ein neuer Ausweis folgt dem Recht bis Ende 2026 » | 1, 2, 3 | non retenu pour ce tour — à corriger : mots simples dans les résultats, sigle développé à la première apparition |
| 8 | Page Methode : nom de fichier de code « src/lib/engine/engine.test.ts » visible du public | 1, 2, 3 | non retenu pour ce tour — à corriger (une ligne de texte) ; vient probablement du gabarit de la trame |
| 9 | Accueil centré sur la validité : qui n'a pas d'Ausweis ou vient pour le prix croit s'être trompé de site | 1, 2 | non retenu pour ce tour — raccourcis « Preis prüfen · Brauche ich einen? · Welcher Ausweis? » à étudier (maquette d'abord) |
| 10 | Date « September 2026 » en gros et en vert pour un Ausweis expiré | 2, 3 | non retenu pour ce tour — à corriger : couleur d'alerte et « Abgelaufen seit September 2026 » |
| 11 | Façade : gain d'un Sanierungsfahrplan non chiffré ; phrase « Wer auf den Bonus warten will… » affichée à qui n'a pas de bonus | 3 | non retenu pour ce tour — à corriger : écart chiffré « Mit Sanierungsfahrplan: … € » ; phrase masquée si « Nein / weiß nicht » |
| 12 | Kosten : « Registriernummer » et « Aussteller » non expliqués ; FAQ « Angebote unter dem Richtwert » enterrée ; lien « Online-Ausweis prüfen → » vague | 2 | non retenu pour ce tour — à corriger : demi-ligne d'explication sous le verdict (à sourcer : § 98 GEG/GModG avant d'écrire « DIBt ») |
| 13 | Prix prérempli à 89 € sur Kosten sans dire que c'est un exemple | 2 | non retenu pour ce tour — la mention d'exemple de la trame est affichée au-dessus ; à revoir si un 2ᵉ testeur bute |
| 14 | « Nutzfläche des Gebäudes » : la vendeuse connaît la surface habitable | 1 | non retenu pour ce tour — « Nutzfläche » est le terme de la loi ; une aide « Wohnfläche reicht ungefähr » est à vérifier sur le seuil de 50 m² |
| 15 | Pas d'étape « et maintenant ? » (qui délivre l'Ausweis, quels documents) | 1 | non retenu pour ce tour — à corriger : ligne « So geht es weiter » sur Hausverkauf |
| 16 | Condition U-Wert 0,20 W/(m²K) enfouie dans les replis | 3 | non retenu pour ce tour — à corriger : condition en une phrase dans le résultat façade |
| 17 | Aucun pont entre « Abgelaufen » (accueil) et l'aide à la façade ; pages longues au pied répétitif | 3, 1 | non retenu pour ce tour — structure commune de la trame, pas propre au site |

## À garder (cité par les trois)
Titres-questions des pages (« brauchen Sie einen? », « ist Ihr Angebot fair? », « was zahlt das BAFA dazu? »), réponse immédiate sans e-mail, « Nein / weiß nicht », WPB affiché « nicht mitgerechnet », mention d'indépendance, menu ☰ à sous-titres, sources datées.
