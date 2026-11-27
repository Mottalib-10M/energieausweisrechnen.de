# Test naïf : Sabine (Kassel), vend en décembre 2026 la maison de ses parents (1968, 120 m²)

**Verdict en une ligne :** le site lui donne vite « Ja », elle doit avoir un Energieausweis. En revanche, il ne lui dit nulle part clairement « avant de mettre l'annonce en ligne ». Il ne lui dit pas non plus, sur son propre parcours, que pour sa maison de 1968, faire le certificat en décembre 2026 ou en janvier 2027 change le type de certificat et le prix (environ 300–500 € contre 50–120 €).

---

## 1. Concept

**Après 5 s (01-accueil-1).** Le titre « Energieausweis-Rechner: Gültigkeit, Pflicht und Förderung » correspond à ce que Google lui annonçait. Elle se dit : « Un site qui calcule des choses sur le certificat énergétique. » Mais le premier outil demande « Bis wann gilt Ihr Energieausweis? » avec « Ausgestellt im Jahr 2017 / März ». Elle n'a pas de certificat, et ne sait pas si ses parents en avaient un. Première impression : « Ce calculateur est pour ceux qui en ont déjà un. » La ligne « Noch 4 Monate: rechtzeitig einen neuen bestellen, wenn Sie verkaufen » lui parle quand même, parce que le mot « verkaufen » y figure.

**Après 2 min.** Elle a compris que c'est un ensemble de petits calculateurs (obligation, vente, prix, type de certificat, aides). Le site est indépendant (« kein Energieberater, keine Behörde, keine Provision ») et ne délivre pas de certificat. Il s'adresse aux propriétaires qui vendent, louent ou rénovent. Bénéfice concret pour elle : savoir si c'est obligatoire, ce qu'elle risque (« Bußgeld bis 10.000 € ») et combien ça coûte. Elle ne trouve pas *comment* en obtenir un.

**Clair ?** Oui pour le sujet. Le « pour qui » arrive tard : la page d'accueil parle d'abord à quelqu'un qui possède déjà un certificat.

## 2. « Tout le monde peut-il comprendre ? »

**Non, pas entièrement.** Les résultats en gros caractères (« Ja », « 3 », « nur Bedarfsausweis ») sont lisibles. Ça décroche à cinq endroits :
- **Le jargon dans les résultats :** « bußgeldbewehrt », « Endenergiewert, Energieträger », « Nutzfläche », « unverzüglich », « Wärmeschutzverordnung 1977 », « GModG », « § 80 Abs. 4 ».
- **L'exemple imposé** « Einfamilienhaus von 1972, 140 m², Energieausweis vom März 2017, Fassade und Fenster geplant ». Il ne correspond pas à ce qu'elle a tapé et sème le doute.
- **Les paragraphes juridiques** sous chaque outil. Elle ne les lit pas.
- **La page Methode :** « `src/lib/engine/engine.test.ts` ». Du code, incompréhensible pour elle.
- **Le message clé enterré :** la phrase « muss Pflichtangaben aus dem Ausweis nennen » est la vraie réponse à sa question, mais elle se trouve dans le texte long sous l'outil (11-suite2). Le résultat ne la dit pas.

## 3. Parcours écran par écran

| Fichier | Ce qu'elle pense / fait | Compris / coince |
|---|---|---|
| 01-accueil-1 | « Calculateur de validité ». L'outil demande la date de *son* certificat. | **Coince :** elle n'en a pas, et il n'y a pas d'option « Ich habe keinen ». L'exemple « März 2017 » lui semble être un vrai résultat. |
| 01-accueil-suite… / replis | Sous l'outil : liens et questions fréquentes, dont « Wer darf einen Energieausweis ausstellen? ». | Compris mais long. Elle survole. |
| 02-menu | « Pflichten → Hausverkauf ». Elle repère tout de suite le lien qui la concerne. | **Compris.** Bon menu. |
| 10-…-1 | « Energieausweis Pflicht: brauchen Sie einen? » : exactement sa question. Elle appuie sur « Verkaufen » et tape 120. | Compris. **Hésitation** sur « Nutzfläche des Gebäudes » : elle connaît 120 m² *habitables*. Est-ce la même chose ? |
| 10-suite1 | « Energieausweis Pflicht **Ja** – Ohne Ausweis droht ein Bußgeld bis 10.000 €. » | **Compris, et ça inquiète (utilement).** « Grund: Gesetzlicher Anlass » ne lui dit rien. « Ein gültiger Ausweis genügt: ja, solange er gilt » : elle se demande si ses parents en avaient un. |
| 10-replis | Hypothèses ouvertes : « Baudenkmal? Nein », « Zeitpunkt: bis 31.12.2026 ». | Compris. Elle ne voit pas que « Zeitpunkt » change quelque chose pour elle. |
| 10-suite2/3 | Texte, questions fréquentes, « Passende Seiten ». | Elle repère la carte « Hausverkauf ». Elle ignore « Welcher Ausweis zulässig ist → ». C'est pourtant le lien qui compte pour elle (voir 6.1). |
| 11-…-1 | « Energieausweis beim Hausverkauf: Ihr Fahrplan ». « Inserat… Ja », « Besichtigung… Ja » : bien, c'est son cas. | **Coince** sur « Ausweis ausgestellt: vor 2027 » : elle n'en a pas encore. Que choisir ? |
| 11-suite1 | « Beispiel: Einfamilienhaus von 1972, 140 m²… Fassade und Fenster geplant ». | **Coince :** « Ce n'est pas ma maison. J'ai tapé 120 m² sur la page d'avant. Il n'y a pas de travaux. Le résultat est-il le mien ? » |
| 11-suite1 (résultat) | « Schritte für Sie **3** ». « Jeder dieser Schritte ist bußgeldbewehrt ». « 1. Inserat: Art, Endenergiewert, Energieträger, Baujahr, Klasse ». | En partie compris. Elle ne déduit pas que ces mots sont des valeurs *tirées du certificat*, donc que le certificat doit exister avant l'annonce. « bußgeldbewehrt » : mot de juriste. |
| 11-suite1/2 | 4ᵉ ligne : « Für den Käufer, bis Ende 2026: Käufer muss ein Beratungsgespräch… ». | **Incohérence :** l'écran annonce « 3 Schritte für Sie » mais en liste quatre, dont une pour l'acheteur. Elle se demande si c'est à elle de l'organiser. |
| 11-suite2 | Texte : « wer in kommerziellen Medien… wirbt, muss Pflichtangaben aus dem Ausweis nennen ». | **C'est la réponse.** Elle se trouve hors du résultat, en 2ᵉ phrase d'un bloc de texte. Elle risque de la rater. |
| 11-suite3 | Question fréquente « Muss der Ausweis schon im Inserat stehen? ». | C'est mot pour mot sa question, mais repliée, en bas de page. |
| 11-replis | Sources « § 80 Abs. 4, § 87, § 108 GModG… ». | Inutile pour elle, mais ça rassure sur le sérieux. |

Les autres captures (03–09, 12–14) décrivent d'autres personnes. Points utiles qu'elle y croiserait :
- **08 :** « Bauantrag vor dem 1.11.1977? Ja » → « Zulässig **nur Bedarfsausweis** – Ab 1.1.2027 dürfte dieses Haus auch einen Verbrauchsausweis haben. » C'est l'information qui la concerne directement, et elle ne la voit pas sur son parcours.
- **12 :** « Üblicher Rahmen 50 € – 120 € » (Verbrauchsausweis) et « Bedarfsausweis 300 € – 500 € ». Clair.
- **13 :** l'outil de validité d'un certificat existant. Utile seulement si les parents en ont un.
- **05 / 06 / 14 :** aides à la rénovation. Hors sujet pour elle.
- **09 :** page Methode, illisible pour elle.

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Pflicht (10) | Oui, par le menu ou la carte « Pflicht » | Oui (« Ja ») | **Oui**, réponse directe | 4 |
| Hausverkauf (11) | Oui | À moitié (exemple, « vor 2027 », 3 étapes annoncées / 4 affichées) | Oui, mais le « avant l'annonce » reste implicite | 3 |
| Welcher Ausweis (08) | Seulement par le petit lien « Welcher Ausweis zulässig ist → » | Moyen (« Wärmeschutzverordnung 1977 ») | **Très**, c'est là que se joue le coût | 2 |
| Kosten (12) | Par les cartes « Kosten » | Oui | Oui (fourchettes de prix) | 4 |
| Gültigkeit, accueil (01/13) | Oui, c'est le 1ᵉʳ écran | Oui | Faible : elle n'a pas de certificat | 3 |
| Neu ab 2027 (07) | Par le menu | Formulaire compris. Texte trop juridique. | Moyen, alors qu'elle est en plein dans la bascule de date | 2 |
| BAFA / Fassade / KfW (05, 06, 14) | Oui | Pas pour elle | Non | — |
| Questions fréquentes (replis) | Oui | Oui | Oui, la bonne question est en bas de 11 | 3 |
| Methode (09) | Par le pied de page | Non | Non | 1 |

## 5. Enchaînement et navigation

- **Bien :**
  - Le menu ☰ est clair (« Pflichten – Verkauf, Vermietung, ab 2027 »).
  - Le fil d'Ariane fonctionne (« Start / Pflicht »).
  - Les « Passende Seiten und Rechner » amènent bien de Pflicht vers Hausverkauf.
- **Mal :**
  - **La surface tapée ne suit pas :** 120 m² sur la page 10, puis « 140 m² » d'exemple sur la page 11.
  - **Le lien qui compte est mal mis en avant :** le lien vers le type de certificat (08) est un petit texte vert sous le résultat de la page 10. Sur la page 11, le lien proposé sous le résultat est « Bis wann Ihr Ausweis gilt → ». Elle n'a pas de certificat, donc ce lien ne lui sert à rien.
  - **Aucune étape « et maintenant ? » :** rien ne dit comment obtenir le certificat. Le site précise qu'il ne délivre pas de certificat, mais il n'explique pas non plus vers qui se tourner.
  - **Chaque page se termine pareil** (questions fréquentes, cartes, sources, auteur). Pages longues, structure répétitive.

## 6. Difficultés classées

1. **La date change le certificat et le prix, et elle ne le voit pas sur son parcours (10, 11 ; l'info n'est qu'en 08).** Maison de 1968 : un certificat fait en décembre 2026 doit être un « Bedarfsausweis » (≈ 300–500 €). À partir du 1.1.2027, un « Verbrauchsausweis » suffit (≈ 50–120 €). C'est la décision clé de Sabine, et elle passe à côté.
   → **Recommandation :** dans le résultat de la page 11, ajouter la question « Baujahr vor 1978? ». Si oui, afficher : « Bestellen Sie den Ausweis noch 2026, brauchen Sie einen Bedarfsausweis (ca. 300–500 €). Ab 1.1.2027 reicht ein Verbrauchsausweis (ca. 50–120 €). Wer im Januar inseriert, spart. »
2. **« Avant l'annonce » n'est pas dit dans le résultat (11-suite1).** « 1. Inserat: Art, Endenergiewert, Energieträger, Baujahr, Klasse » est cryptique.
   → Remplacer par : « 1. Vor dem Inserat: Ausweis besorgen. Ins Inserat gehören Werte aus dem Ausweis (Ausweisart, Energiewert, Heizungsart, Baujahr, Klasse). »
3. **Aucune option « pas encore de certificat » (11-1 : « Ausweis ausgestellt: vor 2027 / ab 2027 »).**
   → Ajouter le choix « Noch keiner ». Même manque sur l'accueil : ajouter « Ich habe noch keinen Ausweis → » sous l'outil de validité.
4. **L'exemple imposé contredit sa saisie (11-suite1 : « Beispiel: Einfamilienhaus von 1972, 140 m²… Fassade und Fenster geplant »).**
   → Sur la page vente, retirer la mention des travaux et réutiliser les données qu'elle a déjà tapées. Ou bien : « Beispielwerte – Ihre Angaben oben ersetzen sie. »
5. **« Schritte für Sie 3 », mais quatre lignes affichées, dont une pour l'acheteur (11-suite1).**
   → Sortir la ligne acheteur du bloc, sous le titre : « Gut zu wissen (Pflicht des Käufers, nicht Ihre) ».
6. **Le jargon dans les résultats (10, 11).**
   → « bußgeldbewehrt » → « Wer das vergisst, riskiert bis 10.000 € Bußgeld. »
   → « Grund: Gesetzlicher Anlass » → « Grund: Sie verkaufen. »
   → « unverzüglich übergeben » → « sofort übergeben ».
7. **« Nutzfläche des Gebäudes » (10-1) : elle connaît la surface habitable.**
   → « Wohnfläche (ungefähr reicht) ». Ou une aide sous le champ : « Wohnfläche eingeben – wir rechnen um. »
8. **Rien n'indique quoi faire ensuite.** Aucune page ne dit concrètement qui contacter, ni quels documents préparer (factures de chauffage des parents ?).
   → Ajouter en fin de résultat sur la page 11 : « So geht es weiter: Aussteller finden (Energieberater, Schornsteinfeger…), Unterlagen: Heizkostenabrechnungen, Baupläne. »

## 7. À garder

- Le titre de la page 10, « Energieausweis Pflicht: brauchen Sie einen? », et la réponse en gros, « **Ja** ».
- L'avertissement visible « Ohne Ausweis droht ein Bußgeld bis 10.000 € ». Il la motive.
- La page « Hausverkauf: Ihr Fahrplan » : l'idée de dérouler les étapes dans l'ordre de la vente (annonce, visite, contrat).
- La phrase « Ab 1.1.2027 dürfte dieses Haus auch einen Verbrauchsausweis haben. » (08). Excellente, à remonter sur son parcours.
- Les fourchettes de prix claires et l'alerte « Auffällig billig » (12).
- La mention d'indépendance (« kein Energieberater, keine Behörde, keine Provision ») et la date « Werte geprüft am 26. November 2026 ».
- Le menu ☰ et ses sous-titres explicatifs.

## 8. Notes

Clarté : 6/10
Facilité : 7/10
Utilité : 7/10

*(Clarté : elle comprend « pour qui » seulement en arrivant sur Pflicht/Hausverkauf, pas sur l'accueil. Facilité : le « Ja » arrive en moins d'une minute, mais la page 11 la fait hésiter. Utilité : sa question a une réponse (« Ja », et les données du certificat vont dans l'annonce), mais implicite. L'information la plus précieuse pour elle, Bedarfs- ou Verbrauchsausweis selon la date, reste hors de son parcours.)*
