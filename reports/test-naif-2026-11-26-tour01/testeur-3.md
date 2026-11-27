# Test naïf : Werner, 61 ans, près de Hanovre (energieausweisrechnen.de, tour 01)

J'ai ouvert les 124 captures dans l'ordre. Les premières sont sorties de ma mémoire de travail en cours de lecture, puis j'en ai relu quelques-unes clés (01-accueil-1, 02-menu-1, 05-…-1, 06-…-suite1). Le rapport s'appuie surtout sur ses captures 13 et 14.

## 1. Concept

**Après 5 s (13-de-2016-9-1)**
- Le titre « Energieausweis-Rechner: Gültigkeit, Pflicht und Förderung » et le cadre « Bis wann gilt Ihr Energieausweis? » collent exactement à sa première question et au résultat Google.
- Il comprend : « je mets la date de mon Ausweis, on me dit s'il est encore bon ».
- La réponse s'affiche tout de suite, sans e-mail et sans bouton « Envoyer ». Pour lui, c'est rassurant.

**Après 2 min**
- C'est un site de petits calculateurs sur le certificat énergétique : validité, obligation, type, prix, et aussi les aides pour isoler.
- Pour qui : un propriétaire de maison.
- Bénéfice concret : il sait que son certificat est périmé. Il obtient aussi un chiffre en euros pour sa façade : « 4.500 € ».

**Clair ?** Oui pour la première question. Pour l'aide à la façade, il faut deviner que c'est sur le même site : le lien « Fassadendämmung » n'arrive qu'au 4e écran de défilement.

## 2. « Tout le monde peut-il comprendre ? »

Verdict : **oui pour la validité, à moitié pour l'aide.**

Ça décroche à quatre endroits :
- **Les sigles, jamais expliqués dans ses écrans** : « BAFA », « GModG », « iSFP », « WPB », « BEG EM ».
- **Les unités** : « kWh je m² im Jahr » et « U-Wert von höchstens 0,20 W/(m²K) ».
- **Le jargon administratif** : « Förder-Vorbehalt » et « Ein neuer Ausweis folgt dem Recht bis Ende 2026 ».
- **Le calcul de l'aide** : le texte dit « fördert das BAFA mit 15 % ». Werner calcule 15 % de 42 000 = 6 300 €, mais le site affiche « 4.500 € » sans dire pourquoi. Il croit à une erreur.

## 3. Parcours écran par écran

| Capture | Ce qu'il croit, ce qu'il fait | Compris / coince |
|---|---|---|
| 01-accueil-1 (exemple) | Il voit « 2017 / März » déjà rempli et « Gültig bis März 2027 ». Le bandeau « Beispiel: Einfamilienhaus von 1972… Ändern Sie die Angaben » lui dit de mettre ses propres valeurs. | Compris |
| 13-de-2016-9-1 | Il choisit 2016 et « September ». Il lit en très gros et **en vert** « September 2026 », puis plus petit : « Abgelaufen: bei Verkauf oder Vermietung brauchen Sie einen neuen Ausweis. » | Compris, avec un léger flottement : le vert fait penser « c'est bon » alors que c'est périmé. |
| 13-…-suite1 | « Noch gültig heute: **nein** » est net. « Ein neuer Ausweis folgt dem Recht bis Ende 2026 » : il ne comprend pas. Est-il obligé d'en refaire un ? | Coince un peu |
| 13-…-suite2 | « Pflicht ist er bei Verkauf, Neuvermietung und Neubau… » : il en déduit qu'il n'a pas besoin d'un nouveau certificat tant qu'il habite la maison. Ensuite viennent « Gebäudemodernisierungsgesetz (GModG) » et une liste de liens. | Compris si on lit bien. La phrase rassurante n'est pas dite noir sur blanc dans le résultat. |
| 13-…-suite3 | Il cherche « façade » et trouve « Bauteile → Fassadendämmung ». | Trouvé en faisant défiler |
| 13-…-replis | Le texte déplié parle de l'exemple « 9.700 € statt 4.500 € ». Ce n'est pas son cas : il risque de retenir ces chiffres. | Risque de confusion |
| 14-…-1 | « Fassadendämmung: was zahlt das BAFA dazu? » Il tape 42.000 et répond « Nein » au Sanierungsfahrplan. « Sehr schlechtes Haus (Bedarfsausweis Klasse H oder ab 300 kWh je m² im Jahr)? » : il ne sait pas et laisse « Nein / weiß nicht ». | Compris, sauf la question « Klasse H ». Heureusement, « weiß nicht » existe. |
| 14-…-suite1 | « BAFA-Zuschuss nach heutigem Stand **4.500 €** », « Ihr Eigenanteil 37.500 € ». | Il a son chiffre. Mais 4 500 €, c'est environ 10,7 % : aucune ligne ne parle d'un plafond. Il doute. |
| 14-…-suite1 | « Bonus für den Sanierungsfahrplan 0 € (kein Fahrplan) » | Il comprend qu'un Fahrplan rapporterait plus, mais ne voit pas combien. |
| 14-…-suite1 | « Wer auf den Bonus warten will: vorher keinen Vertrag ohne Förder-Vorbehalt unterschreiben. » | Il ne comprend pas. Quel bonus ? Il n'en a pas. Que veut dire « Förder-Vorbehalt » ? Inquiétude devant le devis de l'artisan. |
| 14-…-suite2 / replis | « Im Beispielhaus kostet die Fassade 38.000 €: das ergibt 6.100 € Zuschuss. » | Contradiction apparente : moins cher et plus d'aide que lui. Il ne voit pas que l'exemple a un Fahrplan. |
| 14-…-replis-suite3 | « U-Wert von höchstens 0,20 W/(m²K) » | Incompris. C'est pourtant une condition de l'aide, qu'il devrait vérifier avec l'artisan. |
| 14-…-suite3 | FAQ « Was ist ein Worst Performing Building? », « Welcher U-Wert ist für die Förderung nötig? » | Utile, mais en anglais et en sigles. |
| 09-de-methode | « Höchstgrenze … 30.000 € für die erste Wohnung » : c'est là que se trouve l'explication de son 4 500 €. Mais aussi « `src/lib/engine/engine.test.ts` », du code informatique qui le déroute. | Werner n'ira pas jusque-là. |

## 4. Les fonctions

| Fonction | Trouvée | Comprise | Utile pour lui | Évidence /5 |
|---|---|---|---|---|
| Validité de l'Ausweis (accueil) | Oui, dès le 1er écran | Oui (« Abgelaufen », « nein ») | Oui, c'est sa question 1 | 5 |
| Aide façade (Fassadendämmung) | Oui, après 3-4 défilements ou par le menu | Le montant oui, le calcul non | Oui, c'est sa question 2 | 3 |
| Pflicht (obligation) | Liens et menu | Oui (« Ja », amende) | Moyen : il ne vend pas | 4 |
| Welcher Ausweis? | Menu | Les mots « Verbrauch/Bedarf » sont durs | Faible pour l'instant | 3 |
| Kosten (prix du certificat) | Menu | Oui (« Auffällig billig ») | Utile s'il vend un jour | 4 |
| BAFA-Zuschuss global | Lien « Gesamten Zuschuss berechnen » | Oui | Moyen | 3 |
| Menu ☰ | Oui | Rubriques claires (« Ausweis », « Pflichten », « Förderung ») | Oui | 4 |
| Häufige Fragen | Oui | Questions bien posées | Oui | 4 |

## 5. Enchaînement et navigation

**Ce qui marche**
- Chaque calculateur se termine par un lien d'action (« Welchen Ausweis Sie brauchen → », « Gesamten Zuschuss berechnen → »).
- Il y a un fil d'Ariane (« Start / Fassadendämmung ») et un menu lisible.

**Ce qui manque**
- Aucun pont direct entre le résultat « Abgelaufen » et sa deuxième préoccupation. Il doit faire défiler le texte de loi avant d'atteindre « Fassadendämmung ».
- Sous chaque calculateur, le texte reprend les chiffres de l'exemple (38 000 €, 9 700 €), et non les siens. C'est l'incohérence la plus gênante d'un écran à l'autre.
- Les mêmes pieds de page se répètent sur chaque page : « Herausgegeben von Radif Partners », « Passende Seiten und Rechner », « Quellen », « Geschrieben von ». C'est long sur téléphone, mais ça ne gêne pas.

## 6. Difficultés classées

1. **14-…-suite1 : 4 500 € au lieu de 15 %, sans explication.**
   - Vécu : « 15 % de 42 000, ça fait 6 300. Le site se trompe ou me cache quelque chose. »
   - Recommandation : ajouter une ligne dans le résultat. Texte : « **Förderfähig: 30.000 €** (Höchstgrenze ohne Sanierungsfahrplan). Die übrigen 12.000 € werden nicht gefördert. »
2. **14-…-suite1 : il ne voit pas ce que le Fahrplan lui rapporterait.**
   - Vécu : « 0 € (kein Fahrplan) », et alors ? Combien en plus ?
   - Recommandation : afficher l'écart chiffré. Texte : « **Mit Sanierungsfahrplan: … € statt 4.500 €.** Was der Fahrplan kostet → »
3. **14-…-suite1 : « Förder-Vorbehalt » et l'avertissement sur un bonus qu'il n'a pas.**
   - Vécu : peur de signer le devis de l'artisan.
   - Recommandation : masquer la phrase quand « Nein / weiß nicht » est choisi, ou l'écrire en clair. Texte : « Unterschreiben Sie den Auftrag erst, wenn darin steht: gilt nur, wenn die Förderung bewilligt wird. »
4. **14-…-suite2 : le texte reprend l'exemple (38 000 € → 6 100 €) juste sous son résultat.**
   - Vécu : contradiction, perte de confiance.
   - Recommandation : préfixer clairement le texte. Texte : « **Zum Vergleich, unser Beispielhaus (mit Fahrplan):** … »
5. **Sigles non expliqués (BAFA, GModG, iSFP, WPB).**
   - Vécu : « Wer ist BAFA? »
   - Recommandation : développer à la première apparition. Texte : « BAFA (Bundesamt für Wirtschaft, die staatliche Förderstelle) », « Sanierungsfahrplan (iSFP, ein Plan vom Energieberater) ».
6. **13-…-1 : grosse date en vert pour un certificat périmé.**
   - Vécu : en lisant de travers, il croit d'abord que c'est bon.
   - Recommandation : couleur d'alerte et titre explicite. Texte : « **Abgelaufen seit September 2026** ».
7. **13-…-suite1 : « Ein neuer Ausweis folgt dem Recht bis Ende 2026 ».**
   - Vécu : incompréhensible, et il ne sait pas s'il doit agir.
   - Recommandation : dire clairement ce qu'il doit faire, en ajoutant dans le résultat : « **Solange Sie selbst darin wohnen, brauchen Sie keinen neuen.** Erst beim Verkauf oder Vermieten. »
8. **14-…-replis-suite3 : la condition « U-Wert 0,20 W/(m²K) » est enfouie et illisible.**
   - Vécu : il passe à côté d'une condition de l'aide.
   - Recommandation : mettre cette condition dans le résultat. Texte : « Bedingung: Ihr Handwerker muss bestätigen, dass die Wand danach den U-Wert 0,20 erreicht. Fragen Sie ihn danach. »

## 7. À garder

- Le premier écran : une question, deux listes déroulantes, la réponse immédiate. C'est parfait pour sa question 1.
- Aucun e-mail ni inscription demandé. « kein Energieberater, keine Behörde, keine Provision » rassure.
- Le bandeau « Beispiel: … Ändern Sie die Angaben » disparaît dès qu'il change les valeurs. C'est clair.
- « Nein / weiß nicht » sur la question technique : il n'est pas bloqué.
- « Ihr Eigenanteil 37.500 € » : c'est le chiffre concret qu'il voulait vraiment.
- Le WPB affiché « (nicht mitgerechnet) » et « keiner » : honnête, sans fausse promesse.
- Les FAQ formulées comme ses propres questions (« Muss ich meinen alten Energieausweis 2027 ersetzen? »).

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 7/10

Utilité notée 7 et non 8 : son chiffre (4 500 €) est bien là, mais sans le plafond de 30 000 € il n'y croit pas. Il ne voit pas non plus ce qu'un Fahrplan lui ferait gagner.

---
Je n'ai pas revu les captures 01 à 06 (hors celles relues) après leur sortie de ma mémoire de travail ; les citations de ces pages sont limitées à ce que j'ai relu.
