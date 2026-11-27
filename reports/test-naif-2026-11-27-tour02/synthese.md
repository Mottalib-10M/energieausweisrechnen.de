# Synthèse — tour 02 (2026-11-27), version testée 7c9e5cf (code ec5c76d : factory D, D3, D4, D5 portée ; D6 non porté)

Un seul tour (brief du 27/11) : rien n'est corrigé après le tour. Chaque ligne porte « non retenu pour ce tour » ; « à corriger » dans la raison = défaut réel à traiter si l'éditeur ouvre une suite.

## Notes

| Testeur | Persona / cas | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Sabine, 45 ans, vend la maison de 1968 (Pflicht + Hausverkauf) | 6 | 6 | 7 |
| 2 | Jonas, 24 ans, offre à 59 € (Kosten) | 7 | 7 | 8 |
| 3 | Werner, 61 ans, Ausweis 09/2016 + façade 42 000 € | 7 | 7 | 8 |
| **Moyenne** | | **6,7** | **6,7** | **7,7** |

Avant (tour 01) : 7,0 / 7,3 / 7,0. Aucune note sous 6, mais Clarté et Facilité sous 7 : **non validé**.

## Difficultés

| # | Difficulté | Testeur(s) | Décision |
|---|---|---|---|
| 1 | Bascule 1977 / 1.1.2027 désormais dite dans l'étape suivante, mais en phrase conditionnelle (« Bauantrag vor November 1977 … nicht auf den Wärmeschutz von 1977 nachgerüstet? ») que la lectrice ne sait pas trancher ; l'outil ne demande pas l'année | 1, 2 | non retenu pour ce tour — à corriger : question « Baujahr / Bauantrag vor November 1977? » dans Pflicht, Hausverkauf et Kosten, et la phrase devient une réponse (« Für Ihr Haus: bis 31.12.2026 Bedarfsausweis … ») |
| 2 | « Attendre janvier = 250 à 400 € de moins » jamais dit en clair ; le réglage « Zeitpunkt » reste dans le repli | 1 | non retenu pour ce tour — à corriger avec le n° 1 (écart en euros dans la réponse ; fait de droit déjà sourcé) |
| 3 | Étape suivante trop longue et jargonneuse (Registriernummer der amtlichen Registrierstelle, Energieeffizienz-Experte, Förderzusage, Wärmeschutz von 1977) | 1, 2, 3 | non retenu pour ce tour — à corriger : 3 puces courtes ; « vor dem Unterschreiben des Angebots beantragen » en tête pour la façade |
| 4 | Verdict « Im Rahmen, aber unter 70 €: genau prüfen » et « Abgelaufen seit … » en vert, couleur du « OK » | 2, 3 | non retenu pour ce tour — couleur de `[data-reponse]` fixée par la trame (MiniSim) : défaut de factory, une couleur d'alerte selon le verdict est à prévoir dans le gabarit |
| 5 | « Abgelaufen » sans dire qu'on n'en a pas besoin pour habiter sa maison | 3, 2 | non retenu pour ce tour — à corriger : étape suivante « Solange Sie selbst wohnen: nichts zu tun » (fait déjà sur la page Pflicht) |
| 6 | Sanierungsfahrplan : « Mit Sanierungsfahrplan bekämen Sie 6.900 € » sans dire ce que c'est, ce que ça coûte, où l'obtenir | 3 | non retenu pour ce tour — à corriger : lien vers la page Sanierungsfahrplan dans la ligne, coût net après BAFA (outil isfp) |
| 7 | Hausverkauf : bloc d'exemple sans champ pour le changer, surface tapée sur Pflicht non reprise, même étape suivante que Pflicht | 1 | non retenu pour ce tour — à corriger : clés `remember` communes (surface, motif) et étape propre à la vente |
| 8 | Bouton « Einfamilienhaus » non enfoncé (seul « Beispiel: Einfamilienhaus » dessous) : doute sur la prise en compte | 2 | non retenu pour ce tour — comportement de la trame (bouton d'exemple, maquette AVANT-APRES-2 point 1 : l'éditeur garde l'actuel) |
| 9 | Verbrauchs- / Bedarfsausweis jamais définis sur Kosten ; « BAFA » jamais expliqué (« l'État ») | 2, 3 | non retenu pour ce tour — à corriger : une demi-ligne d'aide sous les boutons ; « BAFA (Bundesamt, also der Staat) » à la première apparition |
| 10 | Accueil centré sur la validité, résultat d'exemple pré-affiché pouvant passer pour le sien ; pas de raccourci « Ist mein Preis fair? » / « Brauche ich einen? » | 1, 2, 3 | non retenu pour ce tour — déjà au tour 01 ; maquette d'abord |
| 11 | Ligne « Für den Käufer … Beratungsgespräch » : la vendeuse croit devoir faire quelque chose | 1 | non retenu pour ce tour — à corriger : « Für Sie als Verkäufer: nichts zu tun » |
| 12 | Sigles et renvois juridiques dans les textes sous l'outil (GModG, BGBl., KfW 261, iSFP, WPB, U-Wert) ; « Ein neuer Ausweis, heute bestellt — nach den Regeln bis Ende 2026 » incompris | 2, 3 | non retenu pour ce tour — à corriger : retirer la ligne « heute bestellt » du résultat Gültigkeit ; sigles développés |
| 13 | Pas de pont de la validité (accueil) vers l'aide façade ; « qui délivre le certificat » seulement en FAQ repliée | 3, 1 | non retenu pour ce tour — structure commune, à étudier avec le n° 10 |

## À garder (cité par les testeurs)
Réponse en gros (« Ja, Sie brauchen einen Energieausweis », « Abgelaufen seit September 2026 », « 4.500 € » avec « Sie zahlen selbst 37.500 € » et le plafond de 30.000 € visible), étape suivante sous chaque résultat, fourchette ADAC datée, mention d'indépendance, exemple du texte caché après la saisie.
