# Plan de test — energieausweisrechnen.de (site 29)

Site allemand (Energieausweis + aides à la rénovation), deux langues : `de` (défaut, `/de/…`) et `en` (`/en/…`, balise `en-GB`). Port **6529**.
Relu le 2026-11-26 ; tour 01 passé le 27/11 ; gestes et attendus mis à jour au portage D (2026-11-27, tour 02).

## Lancer

```
cd ~/Documents/GitHub/a-publier/Mottalib-10M/energieausweisrechnen.de
npm run build && npm run preview            # http://127.0.0.1:6529
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh . 6529 reports/test-naif-AAAA-MM-JJ/captures \
  --langue=de-DE --site=energieausweisrechnen.de <chemins…>
```

- `--langue=de-DE` (testeurs allemands ; `--langue=en-GB` pour un tour en anglais, chemins `/en/…`).
- `--site=energieausweisrechnen.de` (présent dans l'adresse canonique de chaque page).

## Gestes de capture (mis à jour au portage D, 2026-11-27)

- Choix de 5 options au plus (Oui / Non, « Was haben Sie vor? », « Ausweis », « Sanierungsfahrplan vorhanden? ») : rangée de boutons `[data-boutons] [data-choix=<valeur>]`. Geste : `cliquer=[data-mini=<mini>] [data-choix="<valeur>"]` quand le mini n'a qu'une rangée, sinon `cliquer=[data-mini=<mini>] fieldset:has(legend:has-text("<début du libellé>")) [data-choix="<valeur>"]`. Un clic vaut saisie (la mention d'exemple disparaît).
- Listes de plus de 5 options (année, mois) : `choisir=#<id>=<valeur>` ; montants : `taper=#<id>=<nombre>`.
- Identifiants des champs : `#outil-<mini>-<champ>` sur les pages, `#rechner-gueltigkeit-<champ>` sur l'accueil.
- Chaque outil porte `data-calc` et `data-mini` ; réponse en gros `[data-reponse]`, étape suivante `[data-ensuite]`, exemple chiffré du résumé `[data-exemple-texte]` (caché à la première saisie).
- Champs décisifs sortis du repli : « Baudenkmal? » (Pflicht), « Auf Stand der Wärmeschutzverordnung 1977 gebracht? » (Welcher Ausweis).
- Replis : « Weitere Angaben ändern », « Details », « Quellen », « Alles erklärt … » (capture « -replis » automatique).

## Parcours commun (avant les cas)

`/ /de/energieausweis-pflicht/ /de/energieausweis-kosten/ /de/bafa-foerderung/ /de/fassadendaemmung-kosten/ /de/energieausweis-2027/ /de/methode/`

## Un cas par persona (chacun après `--neuf`, dans l'ordre des testeurs)

### 1. Cœur de cible, 45 ans — Sabine, employée, vend la maison de ses parents (1968, 120 m²) en décembre 2026
Sa question : « Dois-je faire faire un Energieausweis avant l'annonce ? »

```
--neuf '/de/energieausweis-pflicht/|cliquer=[data-mini=pflicht] fieldset:has(legend:has-text("Was haben Sie vor")) [data-choix="1"]|taper=#outil-pflicht-flaeche=120'
       '/de/energieausweis-hausverkauf/'
```
Attendu, page 1 : en gros « **Ja, Sie brauchen einen Energieausweis** », « Grund: Verkauf, Vermietung oder Neubau … », alerte « Bußgeld bis 10.000 € », étape suivante « Besorgen Sie den Ausweis vor dem Inserat. Bauantrag vor November 1977 … bis 31.12.2026 nur ein Bedarfsausweis (ADAC: 300 € – 500 €). Ab 1.1.2027 … Verbrauchsausweis (50 € – 120 €). » + lien « Welcher Ausweis für Ihr Haus → ».
Attendu, page 2 (sans geste) : « Schritte für Sie : **3** » (1. Ins Inserat schreiben, 2. Besichtigung, 3. Nach dem Kaufvertrag), ligne « Für den Käufer, bis Ende 2026 », même étape suivante (bascule 1977/2027) ; la mention d'exemple reste affichée.

### 2. Pressé, 24 ans — Jonas, a vu une offre en ligne à 59 € pour un Verbrauchsausweis
Sa question : « 59 € pour un Energieausweis, c'est sérieux ? »

```
--neuf '/de/energieausweis-kosten/|cliquer=[data-mini=kosten] fieldset:has(legend:has-text("Ausweis")) [data-choix="1"]|taper=#outil-kosten-preis=59'
```
Attendu : en gros « **Im Rahmen, aber unter 70 €: genau prüfen** », « Üblicher Rahmen (ADAC): 50 € – 120 € », étape suivante (questions au vendeur : Aussteller, Fotos ou Begehung, Registriernummer ; puis bascule 1977/2027) + lien « Welcher Ausweis für Ihr Haus → ».

### 3. Senior méfiant, 61 ans — Werner, maison de 1965, Ausweis de septembre 2016, devis de 42 000 € pour la façade, pas de Sanierungsfahrplan
Ses questions : « Mon Ausweis est-il encore valable ? » puis « Combien l'État paie-t-il pour la façade ? »

```
--neuf '/de/|choisir=#rechner-gueltigkeit-ausstellJahr=2016|choisir=#rechner-gueltigkeit-ausstellMonat=9'
       '/de/fassadendaemmung-kosten/|taper=#outil-fassade-daemmung=42000|cliquer=[data-mini=fassade] fieldset:has(legend:has-text("Sanierungsfahrplan")) [data-choix="0"]'
```
Attendu, accueil : en gros « **Abgelaufen seit September 2026** », « Ausgestellt: September 2016 », alerte « Abgelaufen: … neuen Ausweis », étape suivante « Wenn Sie verkaufen oder vermieten … » + lien.
Attendu, façade : « BAFA-Zuschuss nach heutigem Stand : **4.500 €** », « Sie zahlen selbst 37.500 € » (en valeur), « Gefördert werden höchstens 30.000 € im Jahr : 30.000 € von 42.000 € », « Mit Sanierungsfahrplan bekämen Sie 6.900 € » ; Details : Grundförderung 15 % × 30.000 € = 4.500 €, Bonus 0 € (kein Fahrplan), condition U-Wert 0,20 ; étape suivante (expert, contrat sous condition, demande avant les travaux). Pas de phrase « Wer auf den Bonus warten will » (il a répondu Nein au bonus).

## À dire aux testeurs (consigne)

- Les captures des cas sont faites sur un téléphone neuf ; les valeurs ci-dessus ont été tapées, le reste est l'exemple annoncé à l'écran.
- Le bonus « WPB » n'est pas compté dans les montants : il est annoncé, pas ouvert (c'est voulu, pas un oubli).
- Pages longues coupées après 6 écrans (12 pour l'accueil).

## À vérifier soi-même sur les captures avant de lancer les testeurs

- En-tête à 1 024 px : 5 rubriques (Ausweis, Pflichten, Förderung, Beratung, Bauteile ; en anglais Certificate, Duties, Grants, Advice, Building parts) + marque + bouton de langue. Largeur seulement estimée à la lecture du HTML, jamais mesurée : `check-layout` le dira.
- Le libellé long « Sehr schlechtes Haus (Bedarfsausweis Klasse H oder ab 300 kWh je m² im Jahr)? » tient-il sur un écran de 390 px sans écraser la liste ?
- Chaque geste change bien l'écran (un geste sans effet = anomalie du script de capture).
