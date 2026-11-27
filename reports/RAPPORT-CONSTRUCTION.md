# Rapport de construction — energieausweisrechnen.de (site 29, 2026-11-26)

## Domaines
Préféré : **energieausweisrechnen.de** ; autres : sanierrechnen.de, energieausweispreise.de (libres au contrôle du 2026-11-25, voir DOMAINES.md). Rien acheté.

## Pages
21 pages-outils × 2 langues (DE/EN) + accueil, méthode, à propos, contact, rédaction, mentions, confidentialité, cookies, widget (×2) = 62 pages construites, 46 indexables. 5 rubriques de menu (Ausweis, Pflichten, Förderung, Beratung, Bauteile). Un mini par page, aucun en doublon ; volume page par page : non mesuré.

## État des contrôles
- `npm run build` : 0 erreur, 62 pages, check-snippets conforme.
- `npx vitest run` : 193/193 verts (194/194 après la relecture).
- `npm run check:statique` : code de sortie 0 (check-motcle 0/42, check-regles 0 KO, trame la plus proche 48 %, 28 sources vivantes, 0 lien vers le portefeuille). 1 avertissement non bloquant : la date de demande BAFA (« bis Ende 2026 / ab 2027 ») reste un réglage avancé pré-rempli, volontairement (on est en novembre 2026).
- Choix décisifs ≤ 5 options : boutons sans valeur d'avance (`choisir`).
- Minis : `data-mini` et, depuis la relecture, `data-calc` ; mention `data-exemple` ou attente `data-attente` sur chacun.
- git : dépôt local, commit 2e52fae, aucun remote, rien poussé.

## Paramètres sourcés (lus en entier)
GModG (gesetze-im-internet.de, §§ 35, 79-88, 98, 108) ; BGBl. 2026 I Nr. 226 (GModG-Änderung, art. 2 au 1.1.2027) ; Richtlinie BEG EM du 17.08.2026 (taux, plafonds par bâtiment et année civile, bonus iSFP/WPB, Fachplanung, 8.6 cumul, 9.2.1 contrat sous réserve) ; KfW-Merkblatt 261 (09/2026 : Tilgungszuschuss par niveau, NH, WPB, SerSan) ; § 35c EStG ; page BAFA Energieberatung Wohngebäude (50 %, 650/850 €, +250 € WEG, 10 ans, 4 ans).

## Relecture du 2026-11-26 (avant la phase de test)

État : `npm run build` 62 pages, 0 erreur ; `npx vitest run` 194/194 ; `npm run check:statique` code 0 (30 sources vivantes, check-regles 0 KO, check-motcle 0/42). L'avertissement sur la date de demande BAFA a disparu : le champ est supprimé.

### Confirmé sur la source (lu le 2026-11-26)
- **Amende § 108 pour le § 35** : jusqu'à 50 000 € — § 108 Abs. 1 Nr. 2 (« entgegen § 35 Absatz 1 Satz 1 ») et Abs. 2 Nr. 1 (« Nummer 1 bis 3 und 12 bis 14 ») ; 10 000 € pour les Nr. 15 à 22 (§§ 80, 83, 87, 88). https://www.gesetze-im-internet.de/geg/__108.html ; au 1.1.2027 la numérotation glisse (13 à 15, 16 à 23), montants inchangés (BGBl. 2026 I Nr. 226, Art. 2 Nr. 44).
- **§ 35** (0,24 W/(m²K), 1.2.2002, deux ans, exception de rentabilité, 19 °C / quatre mois) : https://www.gesetze-im-internet.de/geg/__35.html
- **§ 87, version 2027** lue en entier dans le PDF du BGBl. (https://www.recht.bund.de/bgbl/1/2026/226/regelungstext.pdf, Art. 2 Nr. 34) : « 1. ob der Energieausweis nach § 81 oder § 82 ausgestellt wurde, 2. das Ausstellungsdatum …, der darin angegebene Jahres-Primärenergiebedarf …, die Energieeffizienzklasse, das Baujahr … und die … wesentlichen Energieträger ». Règle transitoire § 112 Abs. 3 (certificats d'avant le 1.1.2027 : l'ancienne liste de 5 mentions) confirmée. Art. 9 (entrée en vigueur : Art. 2 au 1.1.2027) confirmé.
- **Art. 2, §§ 79 à 83** (numérique, extension de bail, petit bâtiment « weniger als 50 », monument plus exempté, 2 ans de consommation, 16 kWh, 18 mois, 1,35 / 1,2) : confirmés dans le même PDF.
- **BEG EM** (BAnz AT 27.08.2026 B1, PDF relu) : 15 %, iSFP + 5 points au-delà du plafond simple avec 30 000 € minimum et 15 ans, plafonds 30/15/8 et 60/30/15 k€, par bâtiment et année civile, Fachplanung 5 000 / 2 000 par logement / 20 000 € à 50 %, cumul 60 %, 9.2.1 contrat sous condition, 9.4.1 délai de 36 mois, validité 21.07.2026 – 31.12.2030, WPB 8.4.3 (5 points, 3 demandes au plus).
- **EBW** : 50 %, 650 € / 850 €, + 250 € WEG, dix ans, quatre ans — https://www.bafa.de/DE/Energie/Energieberatung/Energieberatung_Wohngebaeude/energieberatung_wohngebaeude_node.html ; la page n'annonce aucun changement pour 2027 et aucune date de fin ; le site n'affirme rien de propre à 2027 pour l'EBW.
- **KfW 261** (Merkblatt 09/2026, PDF relu) : Denkmal 5 %, EH 85 et 70 0 %, EH 55 5 %, EH 40 10 %, NH + 5, WPB + 10 (sauf Denkmal), SerSan 15 / 5, 150 000 € par logement, Baubegleitung 50 %.
- **Prix (sources non officielles)** : ADAC, article du 29.07.2026 (50–120, 100–400, 300–500, 500–1 500 €) ; Verbraucherzentrale, Stand 09.10.2025 (« weniger als 70 Euro », « knapp unter 100 Euro »). Affichés comme Richtwerte, avec la date, dans l'outil, le tableau et l'accueil.

### Corrigé selon la source
1. **Bonus WPB du BAFA** : la Richtlinie dit « ab dem ersten Quartal 2027 », bafa.de « Ab voraussichtlich Q1 2027 » ; ni date ni demande possible. Le site ne l'applique plus : `beg.wpb_in_kraft = false`, le moteur ne l'ajoute à aucun Zuschuss et rend à part `wpbMoeglich`, montré en ligne « Angekündigter Bonus … (nicht mitgerechnet) ». Le champ « Antrag bis Ende 2026 / ab 2027 » est supprimé ; la page et l'outil Fassadendämmung ne comparent plus « 2026 contre 2027 » ; accueil, méthode, FAQ, pages BAFA / Dach / Fenster / iSFP / Effizienzklasse réécrits (« angekündigt, noch nicht beantragbar »). Le jour où le BAFA ouvre le bonus : passer `wpb_in_kraft` à true.
2. **Critères WPB** : lus dans l'Infoblatt « förderfähige Maßnahmen und Leistungen – Sanieren », Version 11.1 (11/2026), Nr. 1.6 (https://www.bafa.de/SharedDocs/Downloads/DE/Energie/beg_infoblatt_foerderfaehige_kosten_neu.html) : logement = Endenergiebedarf ≥ 300 kWh/(m²·a) ou Bedarfsausweis valide de classe H, calcul d'un an au plus ; variante « Baujahr ≤ 1957, enveloppe non rénovée » seulement au-delà de 5 logements avec eau chaude centrale. Mis en paramètres (`beg.wpb_kriterien`), FAQ réécrite, la phrase « pas encore lu » retirée. La maison d'exemple (165 kWh) n'est pas un WPB : le tableau le dit.
3. **Erreur trouvée : « Begehung oder Fotos, neu ab 2027 »**. L'obligation existe déjà (§ 84 Abs. 1 en vigueur, https://www.gesetze-im-internet.de/geg/__84.html) ; l'Art. 2 la déplace au § 83. Corrigé sur l'accueil (tableau, 2 FAQ), les pages 2027, Kosten, Online-Ausweis, Verbrauchsausweis et les outils `online` et `recht2027`.
4. **Annonces § 87 dès 2027** : le site disait que date et Primärenergiebedarf « s'ajoutent » ; la nouvelle liste remplace la valeur d'Endenergie. Corrigé (accueil, page 2027, Hausverkauf).
5. **Prix** : « Ein- oder Zweifamilienhaus » → « Einfamilienhaus » (mot de l'ADAC) ; « Untergrenze seriöser Angebote rund 70 € » (que la Verbraucherzentrale ne dit pas) → ses deux phrases.
6. **Coûts éligibles** (Infoblatt, Nr. 1.5, 2 et 8) : une section ajoutée à la page Fassadendämmung (matériau et pose, échafaudage, évacuation, enduits et peinture nécessaires ; en Eigenleistung le matériau seul).
7. Chiffres en dur passés en paramètres : délai de 36 mois (`beg.bewilligung_monate`), 65 % dans l'outil `vergleich`.

### Retiré
- Le champ « Antrag gestellt » et l'hypothèse « demande en avril 2027 ».
- La ligne « Aussteller / Begehung » des tableaux « ce qui change en 2027 » (rien ne change).

### Défauts trouvés à la lecture du HTML, corrigés
- Outil Hausverkauf : « 4 étapes » dont une concerne l'acheteur, et « chaque étape » passible d'amende → 3 étapes, ligne « Für den Käufer ».
- Outil Pflicht : réglage replié par défaut sur « ab 1.1.2027 » alors qu'on est en 2026 → droit en vigueur le jour du build (outils `pflicht` et `art`).
- Sigles dans les champs et résultats : « iSFP », « WPB », « QNG », « Serielle Sanierung » → mots simples (« Sanierungsfahrplan », « Sehr schlechtes Haus (Bedarfsausweis Klasse H oder ab 300 kWh je m² im Jahr) », parenthèse d'explication) ; « 0 € (erst ab 30.000 €) » affiché à qui n'a pas de Fahrplan → « 0 € (kein Fahrplan) ».
- H1 « Fassadendämmung: jetzt oder mit WPB-Bonus? » → « Fassadendämmung: was zahlt das BAFA dazu? ».
- `data-calc` posé sur chaque mini à côté de `data-mini` (MiniSim, MiniSimAutonome) ; `tests/site-2026-11-26.test.ts` le vérifie dans `dist/`, et `tests/trame-2026-11-26.test.ts` vérifie déjà `data-exemple` ou `data-attente` sur chaque `[data-calc]`.
- Aucun reste d'un autre site (nom, pays, monnaie, mentions légales) dans les pages lues (accueil + 10 pages en allemand, accueil + 6 en anglais).

### Reste à relire par un humain
- En-tête à 1 024 px : 5 libellés courts, largeur estimée seulement (pas de navigateur dans cette phase).
- Les affirmations de droit non chiffrées des FAQ (qui peut délivrer un certificat, § 88 ; numéro d'enregistrement, § 98 ; expert « unabhängig ») n'ont pas été relues phrase par phrase.
- § 35c EStG et § 52 Abs. 35a EStG : non relus dans cette passe (lus à la construction).
- Anlage TMA (valeurs U) : non relue dans cette passe.
- Descriptions meta de 3 pages : « 15 % », « 36 Monate », « 18 Monate » écrits en dur (conformes aux paramètres).
- energiewechsel.de : page protégée par un contrôle de navigateur, non lue (non contourné). kfw.de/261 a répondu 404 à la lecture directe mais reste « vivante » pour check-sources ; les chiffres viennent du PDF du Merkblatt.
- Taux d'intérêt KfW 261 : toujours volontairement non cités.
- Plan de test : `reports/PLAN-TEST.md`.

## Ce qui reste
Achat du domaine (lot de 15), déploiement, DNS, Search Console/Bing, points « reste à relire » ci-dessus, et les « à corriger » de `reports/test-naif-2026-11-26-tour01/synthese.md` si l'éditeur ouvre une suite.

## Phase de test (2026-11-26 → 27) : VALIDÉ au tour 01
- Correctif C porté (1daa631), contraste du pied corrigé (2d46d34), statique vert sur ce code.
- Passage unique sous verrou (`reports/logs/passage-tour01.log`, 27/11 00:52, après le correctif a9fa674 de `captures.mjs`) : check-layout, url-propre, premier-écran, nombres, contraste, saisie à 0 ; 124 captures, 0 erreur JS. Repris après coupure le 27/11 : captures non refaites (sortie 0, aucun changement de `src/` depuis), relues (écrans « -1 » des cas : haut de page, valeurs tapées, résultats attendus : Ja, Auffällig billig, September 2026, 4.500 €).
- 3 testeurs neufs (opus), version 2d46d34 : Sabine 6/7/7, Jonas 7/8/7, Werner 8/7/7 ; moyennes Clarté 7,0, Facilité 7,3, Utilité 7,0. `check-test-naif.py` : 0 défaut.
- Reproches principaux (non corrigés, un seul tour) : bascule Bedarfs-/Verbrauchsausweis au 1.1.2027 absente des parcours vente et prix ; 4.500 € sans le plafond de 30.000 € dans le résultat ; « Auffällig billig » contredit la fourchette 50–120 €. Détail : `reports/test-naif-2026-11-26-tour01/synthese.md`.

## Défauts de factory rencontrés
1. `_trame/new-site.py` l. 174 : l'inscription au registre d'icônes ne se fait que `if cfg.get('flag')` ; le cfg de modèle (copié de steuernselbststaendige.de) n'avait pas `flag` → registre sauté en silence. Corrigé dans mon cfg, ligne `energieausweisrechnen.de de AW` présente.
2. Symbole « EA » déjà pris par eigenanteilrechner.de (refus correct de `inscrire_icone`) → « AW ».
3. `_cfg-steuernselbststaendige.de.json` : `langTags.en = "en-DE"` alors que le site publié a `en-GB` ; copié tel quel, il casse 2 tests de trame (format des nombres en anglais : « 2.430 » au lieu de « 2,430 »). Corrigé dans mon cfg et site-config.
4. Copie d'un site existant : restent à la main HomePage (AbgabenRechner importé en dur), MethodPage, pages légales, embed, `tests/site-*.test.ts` et la charte dans global.css/BaseLayout — rien ne le signale avant le build/tests.
5. (relecture) `MiniSim.tsx` / `MiniSimAutonome.tsx` du modèle portent `data-mini` mais pas `data-calc`, alors que le brief de construction parle de « chaque `[data-calc]` » : deux noms pour le même outil ; ajouté ici dans le site, à reporter dans `_trame/_template`.
6. (relecture) Outil « verdict » : un choix par bouton (`choisir`) ne compte pas comme saisie, donc après le clic l'outil affiche encore « Geben Sie Ihre eigenen Angaben ein » tant qu'un autre champ n'est pas modifié ; le plan de test tape donc toujours une valeur après le clic. À revoir dans la trame si les testeurs butent dessus.
7. (relecture) WebFetch ne lit pas le texte des PDF officiels (BGBl., Bundesanzeiger, BAFA, KfW) : il a fallu extraire le texte du fichier enregistré avec pypdf ; `pdftotext` n'est pas installé.
8. (test) `MethodPage.astro` montre au public le nom de fichier « src/lib/engine/engine.test.ts » (relevé par les 3 testeurs) ; absent de `_trame/_template`, venu du site copié (steuernselbststaendige.de) : la copie d'un site propage ses défauts sans contrôle.
9. (test) Le texte d'exemple sous chaque outil garde les chiffres de l'exemple à côté du résultat tapé (140 m², 38.000 € → 6.100 €) : deux testeurs y voient une contradiction. Défaut de gabarit (texte statique sous un outil dynamique), pas propre au site.

## Portage de la factory du 27/11 (D, D3, D4, D5) — 2026-11-27, tour 02
- Fusion trois voies (base `banc-D/_trame` 6bc88c2 ; D5 : base 3072a6b) vers `_trame/_template` d176c91. Gardé du site : `cta` de MiniSim, gris `navy-700` (contraste), `getSpec` du site. `placeholder` de NumberField abandonné (inutilisé).
- Specs : `reponse` sur les outils à verdict (Pflicht, Kosten, Welcher Ausweis, Abrechnungen, Dach, Fenster, Fahrplan, Online, Steuer, Vergleich) et sur Gültigkeit (« Abgelaufen seit … ») ; étape suivante par issue (`out.ensuite`), tirée des textes déjà sourcés du site (BEG EM 9.2.1, BAFA EBW, KfW 261, § 80/82 GModG 2026 et 2027, ADAC) ; `sansEnsuite` sur Bedarf et Klasse (estimations) ; `decisif` sur Baudenkmal et Wärmeschutz 1977 ; l'argent d'abord (rows = ce qu'on paie, barème dans Détails) ; exemple du résumé en ligne (`<!--ex-->`, 9 pages + accueil).
- Reproches du tour 01 traités : bascule 1977 / 1.1.2027 (Bedarfs- 300–500 € → Verbrauchsausweis 50–120 €) dans l'étape suivante de Pflicht, Hausverkauf et Kosten (`BASCULE_1977`, _kit.ts) ; plafond 30.000 € dans le résultat Façade (+ « Mit Sanierungsfahrplan bekämen Sie 6.900 € ») ; Kosten : 59 € → « Im Rahmen, aber unter 70 €: genau prüfen » ; Methode sans nom de fichier ; sigles et jargon des résultats (unverzüglich, bußgeldbewehrt, Förder-Vorbehalt, Gesetzlicher Anlass, U-Wert expliqué).
- Non fait, avec raison : `dateExemple` (la date d'exemple est celle du personnage « Ausweis vom März 2017 » ; la rendre relative contredirait le texte d'exemple) ; clés `remember` (le site n'en a aucune).
- Test 27 l. 84 assoupli comme schuldnerrechner.de (étape donnée par la réponse), commentaire dans le test. Test 27d copié, vert.
- Contrôles : build, tsc, vitest 257/257, `check:statique` 0 (commit ec5c76d).
- D6 (libellé « Affiner le calcul : N autres données ») non porté : captures du tour 02 déjà dans la file du verrou quand D6 est arrivé (consigne du coordinateur).
- Passage sous verrou (`reports/logs/passage-tour02.log`, 27/11 16:54, après 30 min de file) : check:navigateur 0, 116 captures, 0 erreur JS, EXIT 0. Vu à l'écran : réponse en gros sur les 3 cas, étape suivante avec lien, boutons `[data-choix]` enfoncés au clic, « Baudenkmal? » (décisif) hors du repli, exemple du résumé étiqueté « Beispiel: » puis caché après la saisie (13-…-suite2).
- Tour 02, version 7c9e5cf, 3 testeurs opus un par un : Sabine 6/6/7, Jonas 7/7/8, Werner 7/7/8 → 6,7 / 6,7 / 7,7 (tour 01 : 7,0 / 7,3 / 7,0). **Non validé** (Clarté et Facilité < 7). `check-test-naif.py` : 2 défauts (ces deux moyennes). Arrêt : pas de correction, pas d'autre tour.
- Reproches principaux restants : bascule 1977/2027 dite en phrase conditionnelle sans question « Baujahr » ; étapes suivantes longues et jargonneuses ; verdicts d'alerte affichés en vert (couleur de la trame).

## Reprise après le tour 02 (2026-11-27 soir) — alléger, bascule 1977/2027, D6 ; tour 03
- D6 porté (fusion trois voies, base `_trame` d176c91 → eb57ea2) : `libelles-trame.ts`, `MiniSim.tsx` (gris navy-700 du site gardé), `MiniSimAutonome.tsx`, tests 27, 27e, testeurs-naifs. Repli : « Genauer rechnen: N weitere Angabe(n) ».
- Bascule 1977/2027 : `baujahrFelder` / `welcherAusweis` (_kit.ts) remplacent `BASCULE_1977`. Boutons hors repli « Bauantrag des Hauses » (vor / ab November 1977), « Wände, Dach und Fenster auf dem Wärmeschutz-Stand von 1977 ? » (Nein / weiß nicht, Ja), « Wohnungen im Haus » (1 / 2 bis 4 / 5 oder mehr) sur Pflicht (si vente / location), Hausverkauf (son champ `we` numérique, sorti du repli) et Kosten (maison individuelle). Réponse nette « Für Ihr Haus: bis 31.12.2026 nur ein Bedarfsausweis (300–500 €). Ab 1.1.2027 genügt … (50–120 €): 180 € bis 450 € weniger » (écart = bornes ADAC 29.07.2026 ; règle § 80 Abs. 3 GModG 2026 et § 80 Abs. 3 / § 82 Abs. 1 ab 2027, `ausweisArt` du moteur, déjà sourcés). Sans réponse à « Bauantrag » : la question est posée dans l'étape suivante. Kosten : Verbrauchsausweis pour une maison qui n'y a droit qu'en 2027 → alerte « Achtung: … erst ab 1.1.2027 ».
- Étapes suivantes allégées : ANTRAG (« Auftrag nur mit dem Zusatz „gilt nur, wenn der Zuschuss zugesagt wird“ … Antrag beim BAFA (Bundesamt, das zahlt), vor Beginn »), expert → Details (`EXPERTE`, Fassade, BAFA, Fenster) ; Kosten : 3 questions courtes, Registriernummer et « Vermieter … nicht umlegen » → Details ; Gültigkeit : « Nur wenn Sie verkaufen oder vermieten: neuen Ausweis vor dem Inserat bestellen », ligne « heute bestellt » et « Baujahr / Ausstellungsdatum » → Details ; EBW, iSFP, KfW 261, Vergleich : « Energieberater aus der amtlichen Expertenliste ». Hausverkauf : « Für den Käufer (Sie müssen nichts tun) », « Wann ist oder wird Ihr Ausweis ausgestellt? ».
- Verdicts d'alerte par les mots : « Achtung: abgelaufen seit … » (+ alerte « Wohnen Sie selbst darin … nichts tun »), « Vorsicht: sehr günstig. Vor der Bestellung prüfen », « Vorsicht: auffällig billig ». Couleur inchangée (défaut de factory).
- Contrôles : build, tsc, vitest 265/265 (5 tests ajoutés : `welcherAusweis`, alerte Kosten), `check:statique` 0. Commit 3284094.
- Passage sous verrou lancé (`reports/logs/passage-tour03.log`), captures dans `reports/test-naif-2026-11-27-tour03/captures`.
- Passage sous verrou : 27/11 17:17 (statique) → 17:49 (après ~30 min de file) : check:navigateur 0, 116 captures, 0 erreur JS, EXIT 0. Vu à l'écran : questions Bauantrag / Wärmeschutz / Wohnungen en boutons hors repli, réponse nette avec 180 € bis 450 € weniger (Pflicht, Hausverkauf), « Für Ihr Haus: Sie haben die Wahl » (Kosten, 1990, question 1977 masquée), « Vorsicht: sehr günstig », « Achtung: abgelaufen seit September 2026 » + « … nichts tun », ANTRAG court (façade), repli « Genauer rechnen: 1 weitere Angabe ».
- Tour 03, version 3284094, 3 testeurs opus un par un : Sabine 6/6/8, Jonas 8/8/7, Werner 7/7/8 → 7,0 / 7,0 / 7,7. **VALIDÉ.** `check-test-naif.py` : 0 défaut. Arrêt : aucune correction après le tour.
- Reproches restants : « maintenant ou janvier » non tranché selon la date de l'annonce (Zeitpunkt encore dans le repli) ; verdicts d'alerte en vert (factory) ; Energieberater obligatoire passé dans Details (allègement allé trop loin pour la façade).
