# Rapport de construction — energieausweisrechnen.de (site 29, 2026-11-26)

## Domaines
Préféré : **energieausweisrechnen.de** ; autres : sanierrechnen.de, energieausweispreise.de (libres au contrôle du 2026-11-25, voir DOMAINES.md). Rien acheté.

## Pages
21 pages-outils × 2 langues (DE/EN) + accueil, méthode, à propos, contact, rédaction, mentions, confidentialité, cookies, widget (×2) = 62 pages construites, 46 indexables. 5 rubriques de menu (Ausweis, Pflichten, Förderung, Beratung, Bauteile). Un mini par page, aucun en doublon ; volume page par page : non mesuré.

## État des contrôles
- `npm run build` : 0 erreur, 62 pages, check-snippets conforme.
- `npx vitest run` : 193/193 verts.
- `npm run check:statique` : code de sortie 0 (check-motcle 0/42, check-regles 0 KO, trame la plus proche 48 %, 28 sources vivantes, 0 lien vers le portefeuille). 1 avertissement non bloquant : la date de demande BAFA (« bis Ende 2026 / ab 2027 ») reste un réglage avancé pré-rempli, volontairement (on est en novembre 2026).
- Choix décisifs ≤ 5 options : boutons sans valeur d'avance (`choisir`).
- Les minis de la factory n'ont pas d'attribut `[data-calc]` (classe `rechner-mini`) : l'exemple est porté par `P.exemple` et la mention d'exemple ; `data-attente` présent sur les invites.
- git : dépôt local, commit 2e52fae, aucun remote, rien poussé.

## Paramètres sourcés (lus en entier)
GModG (gesetze-im-internet.de, §§ 35, 79-88, 98, 108) ; BGBl. 2026 I Nr. 226 (GModG-Änderung, art. 2 au 1.1.2027) ; Richtlinie BEG EM du 17.08.2026 (taux, plafonds par bâtiment et année civile, bonus iSFP/WPB, Fachplanung, 8.6 cumul, 9.2.1 contrat sous réserve) ; KfW-Merkblatt 261 (09/2026 : Tilgungszuschuss par niveau, NH, WPB, SerSan) ; § 35c EStG ; page BAFA Energieberatung Wohngebäude (50 %, 650/850 €, +250 € WEG, 10 ans, 4 ans).

## À relire / non vérifié
- Critères WPB du BAFA (Infoblatt non lu) ; date de départ exacte du bonus WPB BAFA (« voraussichtlich Q1 2027 ») — le site l'applique à partir du 1.1.2027.
- Liste des annonces § 87 version 2027 : lue seulement en extrait du BGBl.
- Montant d'amende § 108 pour § 35 : à relire.
- Liste BAFA des coûts éligibles (Infoblatt förderfähige Kosten) : non lue.
- EBW pour 2027 : pas de texte publié lu.
- Taux d'intérêt KfW 261 : volontairement non cités.
- Prix des Energieausweise (ADAC, Verbraucherzentrale) : non officiels, marqués « Richtwerte ».
- Non fait (reporté par le brief) : testeurs naïfs, captures, check:navigateur, Playwright, en-tête à 1 024 px non mesuré en navigateur.

## Ce qui reste
Achat du domaine (lot de 15), déploiement, DNS, Search Console/Bing, check:navigateur et testeurs naïfs, relectures ci-dessus.

## Défauts de factory rencontrés
1. `_trame/new-site.py` l. 174 : l'inscription au registre d'icônes ne se fait que `if cfg.get('flag')` ; le cfg de modèle (copié de steuernselbststaendige.de) n'avait pas `flag` → registre sauté en silence. Corrigé dans mon cfg, ligne `energieausweisrechnen.de de AW` présente.
2. Symbole « EA » déjà pris par eigenanteilrechner.de (refus correct de `inscrire_icone`) → « AW ».
3. `_cfg-steuernselbststaendige.de.json` : `langTags.en = "en-DE"` alors que le site publié a `en-GB` ; copié tel quel, il casse 2 tests de trame (format des nombres en anglais : « 2.430 » au lieu de « 2,430 »). Corrigé dans mon cfg et site-config.
4. Copie d'un site existant : restent à la main HomePage (AbgabenRechner importé en dur), MethodPage, pages légales, embed, `tests/site-*.test.ts` et la charte dans global.css/BaseLayout — rien ne le signale avant le build/tests.
