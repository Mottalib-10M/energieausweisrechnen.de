# Plan de test — energieausweisrechnen.de (site 29)

Site allemand (Energieausweis + aides à la rénovation), deux langues : `de` (défaut, `/de/…`) et `en` (`/en/…`, balise `en-GB`). Port **6529**.
Relu le 2026-11-26 ; aucun passage en navigateur n'a encore eu lieu (ni captures, ni `check:navigateur`).

## Lancer

```
cd ~/Documents/GitHub/a-publier/Mottalib-10M/energieausweisrechnen.de
npm run build && npm run preview            # http://127.0.0.1:6529
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh . 6529 reports/test-naif-AAAA-MM-JJ/captures \
  --langue=de-DE --site=energieausweisrechnen.de <chemins…>
```

- `--langue=de-DE` (testeurs allemands ; `--langue=en-GB` pour un tour en anglais, chemins `/en/…`).
- `--site=energieausweisrechnen.de` (présent dans l'adresse canonique de chaque page).

## Gestes de capture

- Choix décisifs (≤ 5 options, sans valeur d'avance) : ce sont des boutons, `[data-boutons] button` ; on vise le n-ième : `cliquer=[data-boutons] button:nth-of-type(1)`. Tant qu'aucun n'est choisi, l'outil affiche une attente (`[data-attente]`), pas de résultat.
- Listes : `choisir=#<id>=<valeur>` ; montants : `taper=#<id>=<nombre>`.
- Identifiants des champs : `#outil-<mini>-<champ>` sur les pages, `#rechner-gueltigkeit-<champ>` sur l'accueil.
- Chaque outil porte `data-calc` et `data-mini` (même nom) ; la mention d'exemple est `[data-exemple]`.
- Un outil « verdict » (oui/non) affiche « Geben Sie Ihre eigenen Angaben ein… » tant qu'aucun champ n'a été modifié : le cas doit taper au moins une valeur, sinon la capture ne montre pas de réponse.
- Replis : « Weitere Angaben ändern », « Quellen », « Alles erklärt … » (capture « -replis » automatique).

## Parcours commun (avant les cas)

`/ /de/energieausweis-pflicht/ /de/energieausweis-kosten/ /de/bafa-foerderung/ /de/fassadendaemmung-kosten/ /de/energieausweis-2027/ /de/methode/`

## Un cas par persona (chacun après `--neuf`)

### 1. Cœur de cible, 45 ans — Sabine, employée, vend la maison de ses parents (1968, 120 m²) en décembre 2026
Sa question : « Dois-je faire faire un Energieausweis avant l'annonce ? »

```
--neuf '/de/energieausweis-pflicht/|cliquer=[data-boutons] button:nth-of-type(1)|taper=#outil-pflicht-flaeche=120'
       '/de/energieausweis-hausverkauf/'
```
Attendu, page 1 : « Energieausweis Pflicht : **Ja** », Grund « Gesetzlicher Anlass », alerte « Bußgeld bis 10.000 € » (réglage replié : « bis 31.12.2026 », le droit en vigueur le jour du build).
Attendu, page 2 (sans geste : annonce et visite sont déjà « Ja », c'est son cas) : « Schritte für Sie : **3** » (Inserat, Besichtigung, Nach dem Kaufvertrag) ; ligne « Für den Käufer, bis Ende 2026 » ; la mention d'exemple reste affichée.

### 2. Pressé, 24 ans — Jonas, loue un studio, a vu une offre en ligne à 59 €
Sa question : « 59 € pour un Energieausweis, c'est sérieux ? »

```
--neuf '/de/energieausweis-kosten/|cliquer=[data-boutons] button:nth-of-type(1)|taper=#outil-kosten-preis=59'
```
Attendu : « Ihr Angebot : **Auffällig billig** », « Üblicher Rahmen 50 € – 120 € », alerte « Unter 70 € : prüfen Sie Aussteller, Registriernummer… ».

### 3. Senior méfiant, 61 ans — Werner, maison de 1965, Ausweis de septembre 2016, devis de 42 000 € pour la façade, pas de Sanierungsfahrplan
Ses questions : « Mon Ausweis est-il encore valable ? » puis « Combien l'État paie-t-il pour la façade ? »

```
--neuf '/de/|choisir=#rechner-gueltigkeit-ausstellJahr=2016|choisir=#rechner-gueltigkeit-ausstellMonat=9'
       '/de/fassadendaemmung-kosten/|taper=#outil-fassade-daemmung=42000|choisir=#outil-fassade-isfp=0'
```
Attendu, accueil : « Gültig bis **September 2026** », alerte « Abgelaufen : bei Verkauf oder Vermietung brauchen Sie einen neuen Ausweis ».
Attendu, façade : « BAFA-Zuschuss nach heutigem Stand : **4.500 €** » (15 % de 30.000 €, plafond annuel d'une maison individuelle), « Bonus für den Sanierungsfahrplan : 0 € (kein Fahrplan) », « Angekündigter Bonus für sehr schlechte Häuser (nicht mitgerechnet) : keiner », « Ihr Eigenanteil : 37.500 € ».

## À dire aux testeurs (consigne)

- Les captures des cas sont faites sur un téléphone neuf ; les valeurs ci-dessus ont été tapées, le reste est l'exemple annoncé à l'écran.
- Le bonus « WPB » n'est pas compté dans les montants : il est annoncé, pas ouvert (c'est voulu, pas un oubli).
- Pages longues coupées après 6 écrans (12 pour l'accueil).

## À vérifier soi-même sur les captures avant de lancer les testeurs

- En-tête à 1 024 px : 5 rubriques (Ausweis, Pflichten, Förderung, Beratung, Bauteile ; en anglais Certificate, Duties, Grants, Advice, Building parts) + marque + bouton de langue. Largeur seulement estimée à la lecture du HTML, jamais mesurée : `check-layout` le dira.
- Le libellé long « Sehr schlechtes Haus (Bedarfsausweis Klasse H oder ab 300 kWh je m² im Jahr)? » tient-il sur un écran de 390 px sans écraser la liste ?
- Chaque geste change bien l'écran (un geste sans effet = anomalie du script de capture).
