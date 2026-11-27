/**
 * Startseite (Pillar) « Energieausweis + Sanierungsförderung »: Text rund um den Gültigkeitsrechner.
 * Alle Werte aus params-2026.json (H.P) oder dem Motor (H.M).
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';

const klassenTabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = H.P.klassen.map((k, i) => {
    const von = i === 0 ? 0 : (H.P.klassen[i - 1].bis as number);
    const bereich = k.bis === null ? (de ? `über ${H.num(von)}` : `over ${H.num(von)}`) : i === 0 ? (de ? `bis ${H.num(k.bis)}` : `up to ${H.num(k.bis)}`) : `${H.num(von)} – ${H.num(k.bis)}`;
    return [k.k, bereich];
  });
  return H.table(de ? ['Klasse', 'Endenergie in kWh/(m²·a)'] : ['Class', 'Final energy in kWh/(m²·a)'], rows, de ? 'Energieeffizienzklassen für Wohngebäude (Anlage 10 GModG)' : 'Efficiency classes for residential buildings (annex 10 GModG)', ['l', 'r']);
};
const grenzenTabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = [1, 2, 3, 6, 7, 10].map((we) => [H.num(we), H.eur(H.M.hoechstgrenze(we, false)), H.eur(H.M.hoechstgrenze(we, true))]);
  return H.table(de ? ['Wohnungen', 'Höchstgrenze', 'mit iSFP'] : ['Homes', 'Ceiling', 'with iSFP'], rows, de ? 'Förderfähige Kosten je Gebäude und Kalenderjahr (BEG EM)' : 'Eligible cost per building and calendar year (BEG EM)', ['r', 'r', 'r']);
};
const wechselTabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const R = H.P.recht;
  const rows = de ? [
    ['Form', 'Papier oder PDF', 'digital und maschinenlesbar, Papier auf Wunsch'],
    ['Bedarfsausweis Pflicht', `Wohngebäude unter ${R.we_bedarf_unter} Wohnungen, Bauantrag vor November 1977`, 'nur Gebäude, die nicht ausschließlich dem Wohnen dienen'],
    ['Verbrauchsdaten', `${R.verbrauch_monate_2026} Monate`, `${R.verbrauch_jahre_2027} Jahre`],
    ['Kleines Gebäude', `bis ${H.num(R.klein_m2)} m²`, `unter ${H.num(R.klein_m2)} m²`],
    ['Baudenkmal', 'ausgenommen', 'nicht mehr ausgenommen'],
    ['Mietvertragsverlängerung', 'kein Anlass', 'Anlass'],
  ] : [
    ['Format', 'paper or PDF', 'digital and machine-readable, paper on request'],
    ['Demand certificate required', `residential, under ${R.we_bedarf_unter} homes, applied for before November 1977`, 'only buildings not used solely for housing'],
    ['Consumption data', `${R.verbrauch_monate_2026} months`, `${R.verbrauch_jahre_2027} years`],
    ['Small building', `up to ${H.num(R.klein_m2)} m²`, `under ${H.num(R.klein_m2)} m²`],
    ['Listed building', 'exempt', 'no longer exempt'],
    ['Lease extension', 'no trigger', 'trigger'],
  ];
  return H.table(de ? ['', 'bis 31.12.2026', 'ab 1.1.2027'] : ['', 'to 31 Dec 2026', 'from 1 Jan 2027'], rows, de ? 'Energieausweis: was sich mit dem GModG ändert' : 'Energy certificate: what the GModG changes', ['l', 'l', 'l']);
};
const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  const g = H.M.gueltigkeit(V.ausstellJahr, V.ausstellMonat, H.today);
  const z = H.M.begZuschuss({ daemmung: V.daemmung, fenster: V.fenster, anlage: 0, we: V.we, isfp: true, wpb: false });
  const o = H.M.begZuschuss({ daemmung: V.daemmung, fenster: V.fenster, anlage: 0, we: V.we, isfp: false, wpb: false });
  return { V, g, z, o };
};

const de: PageText = {
  slug: '',
  nav: 'Energieausweis-Rechner',
  card: 'Gültigkeit, Pflicht, Ausweistyp und Förderung der Sanierung, nach dem Recht 2026 und ab 2027.',
  title: 'Energieausweis 2026 und 2027: Gültigkeit, Pflicht, Förderung',
  description: 'Energieausweis: bis wann er gilt, wer ihn braucht, Verbrauchs- oder Bedarfsausweis, was das GModG ab 2027 ändert, BAFA-Zuschuss und KfW für die Sanierung.',
  h1: 'Energieausweis-Rechner: Gültigkeit, Pflicht und Förderung',
  intro: 'Geben Sie das Ausstellungsdatum Ihres Energieausweises ein. Der Rechner zeigt, bis wann er gilt und nach welchem Recht ein neuer ausgestellt würde. Darunter: alles, was Eigentümer 2026 und 2027 zum Ausweis und zur Förderung wissen müssen.',
  resume: (H) => {
    const b = bsp(H);
    return `Ein Energieausweis gilt ${H.P.recht.gueltigkeit_jahre} Jahre ab Ausstellung. Pflicht ist er bei Verkauf, Neuvermietung und Neubau, ab 2027 auch bei Verlängerung eines Mietvertrags. Grundlage ist das Gebäudemodernisierungsgesetz (GModG): so heißt das Gebäudeenergiegesetz seit dem 29. Juli 2026. Das Änderungsgesetz ist im Bundesgesetzblatt verkündet (${H.P.recht.bgbl}); die neuen Regeln für den Ausweis gelten ab dem 1. Januar 2027. Dann wird der Ausweis digital, der Zwang zum Bedarfsausweis für ältere kleine Wohnhäuser fällt weg, zwei Jahre Verbrauchsdaten genügen. <!--ex-->Unser Beispiel: ein Haus von ${b.V.baujahr} mit ${H.num(b.V.wohnflaeche)} m² und einem Ausweis vom März ${b.V.ausstellJahr}; er läuft im März ${b.g.bisJahr} ab. Für Fassade und Fenster zahlt das BAFA ${H.pct(H.P.beg.satz_huelle, 0)} Zuschuss, mit Sanierungsfahrplan mehr: hier ${H.eur(b.z.zuschuss)} statt ${H.eur(b.o.zuschuss)}, weil der Bonus nur auf den Teil über der Grenze ohne Fahrplan zählt.<!--/ex-->`;
  },
  faqs: (H) => [
    { q: 'Wie lange ist ein Energieausweis gültig?', a: `${H.P.recht.gueltigkeit_jahre} Jahre ab dem Ausstellungsdatum, das oben auf dem Ausweis steht. Das gilt für Verbrauchs- und Bedarfsausweise gleichermaßen und auch nach der Reform 2027. Alte Ausweise bleiben bis zum Ende ihrer Laufzeit gültig; niemand muss wegen des neuen Rechts einen neuen Ausweis bestellen, solange kein Anlass eintritt.` },
    { q: 'Ist das GModG schon Gesetz oder nur ein Entwurf?', a: `Es ist geltendes Recht. Das Gesetz wurde am 23. Juli 2026 ausgefertigt und am 28. Juli 2026 verkündet (${H.P.recht.bgbl}). Artikel 1 gilt seit dem 29. Juli 2026 und benennt das GEG um. Die neuen Regeln zum Energieausweis aus Artikel 2 gelten ab dem 1. Januar 2027.` },
    { q: 'Muss ich meinen alten Energieausweis 2027 ersetzen?', a: 'Nein. Ein vor 2027 ausgestellter Ausweis bleibt bis zum Ende seiner Laufzeit gültig und darf bei Verkauf und Vermietung weiter vorgelegt werden. In Immobilienanzeigen gelten für solche Ausweise die bisherigen Pflichtangaben fort. Erst wenn er abläuft und ein Anlass besteht, stellen Sie einen neuen nach neuem Recht aus.' },
    { q: 'Verbrauchsausweis oder Bedarfsausweis: was ist besser?', a: 'Der Verbrauchsausweis ist günstiger, spiegelt aber das Heizverhalten der Bewohner. Der Bedarfsausweis rechnet aus Bauteilen und Technik und ist neutral. Bis Ende 2026 ist der Bedarfsausweis für viele ältere Häuser Pflicht. Ab 2027 dürfen reine Wohngebäude frei wählen; wer sanieren will, profitiert trotzdem vom Bedarfsausweis.' },
    { q: 'Hilft der Energieausweis bei der Förderung?', a: 'Nur indirekt. Für den BAFA-Zuschuss und den KfW-Kredit zählt nicht der Ausweis, sondern die technische Projektbeschreibung und, für Boni, ein Sanierungsfahrplan. Der Ausweis zeigt aber, wo das Haus steht, und eine schlechte Klasse ist oft das Signal, dass sich Dämmung und neue Fenster lohnen.' },
    { q: 'Wer darf einen Energieausweis ausstellen?', a: 'Personen mit einer Ausstellungsberechtigung nach dem Gesetz: unter anderem Architekten, Bauingenieure, bestimmte Handwerksmeister und Techniker mit Zusatzqualifikation sowie Energieberater. Jeder Ausweis bekommt eine Registriernummer bei der Registrierstelle. Der Aussteller muss das Gebäude begehen oder sich Fotos geben lassen, die eine Beurteilung erlauben.' },
  ],
  body: (H) => {
    const b = bsp(H);
    const B = H.P.beg;
    return `<h2>Der Energieausweis in zwei Minuten</h2>
<p>Der Energieausweis ist ein Dokument über den Energiebedarf oder den Energieverbrauch eines Gebäudes. Er ordnet das Haus auf einer Skala von A+ bis H ein, nennt die Heizung und den Energieträger und enthält Modernisierungsempfehlungen. Er wird für das ganze Gebäude ausgestellt, nicht für eine einzelne Wohnung. Die Regeln stehen im ${H.src('gmodg', 'Gebäudemodernisierungsgesetz')}, ab ${H.src('gmodg79', '§ 79')}. Ein Ausweis gilt ${H.P.recht.gueltigkeit_jahre} Jahre; ein neuer wird früher nötig, wenn nach einem größeren Umbau neu gerechnet werden muss.</p>
<p>Es gibt zwei Arten. Der ${H.a('verbrauchsausweis-erstellen', 'Verbrauchsausweis')} nimmt die Abrechnungen der letzten Jahre und rechnet sie auf die Fläche um. Der ${H.a('bedarfsausweis', 'Bedarfsausweis')} rechnet aus Wänden, Dach, Fenstern und Heizung, was das Haus unter Normbedingungen braucht. Welche Art Sie brauchen, hängt bis Ende 2026 vom Baujahr und von der Zahl der Wohnungen ab, ab 2027 nur noch von der Nutzung. Der Rechner ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'Verbrauchs- oder Bedarfsausweis')} sagt es Ihnen in drei Fragen.</p>
<p>Unser Beispielhaus begleitet Sie durch die ganze Website: ein Einfamilienhaus von ${b.V.baujahr} mit ${H.num(b.V.wohnflaeche)} m² Wohnfläche, Energieausweis vom März ${b.V.ausstellJahr}, Kennwert ${H.num(b.V.kennwert)} kWh/(m²·a), also Klasse ${H.M.klasse(b.V.kennwert).klasse}. Die Eigentümer planen eine Fassadendämmung für ${H.eur(b.V.daemmung)} und neue Fenster für ${H.eur(b.V.fenster)}.</p>
<h2>Wann der Ausweis Pflicht ist</h2>
<p>Die Pflicht hängt an einem Anlass. Wer verkauft, neu vermietet, verpachtet oder verleast, muss Interessenten den Ausweis spätestens bei der Besichtigung zeigen und ihn nach Vertragsschluss übergeben. Wer neu baut, lässt ihn nach Fertigstellung ausstellen. Ab 2027 kommt die Verlängerung eines Mietvertrags hinzu. Kleine Gebäude sind befreit, Baudenkmäler bis Ende 2026 ebenfalls. Fehlt der Ausweis, drohen bis ${H.eur(H.P.recht.bussgeld_ausweis)} Bußgeld nach ${H.src('gmodg108', '§ 108 GModG')}. Die Prüfung im Einzelfall macht ${H.a('energieausweis-pflicht', 'der Pflicht-Rechner')}, die Schritte beim Verkauf zeigt ${H.a('energieausweis-hausverkauf', 'die Seite zum Hausverkauf')}.</p>
<p>Auch in Immobilienanzeigen gelten Pflichtangaben: Art des Ausweises, Energiekennwert, wesentlicher Energieträger, Baujahr und Effizienzklasse. Für Ausweise, die ab 2027 ausgestellt werden, lautet die Liste: Art des Ausweises, Ausstellungsdatum, Jahres-Primärenergiebedarf, Effizienzklasse, Baujahr und wesentliche Energieträger. Für Ausweise, die vor 2027 ausgestellt wurden, bleibt es bei der alten Liste. Die Vorschrift steht in ${H.src('gmodg87', '§ 87 GModG')}.</p>
<h2>Was sich am 1. Januar 2027 ändert</h2>
<p>Das ${H.src('bgbl226', 'Gesetz zur Änderung des Gebäudeenergiegesetzes')} vom 23. Juli 2026 ist kein Entwurf mehr: es ist im Bundesgesetzblatt verkündet. Artikel 1 gilt seit dem 29. Juli 2026 und gibt dem Gesetz den neuen Namen. Artikel 2 setzt zum 1. Januar 2027 die Vorgaben der europäischen Gebäuderichtlinie für den Ausweis um. Die Tabelle fasst die Unterschiede zusammen; die Einzelheiten erklärt ${H.a('energieausweis-2027', 'unsere Seite zum Energieausweis 2027')}.</p>
${wechselTabelle(H)}
<p>Für Eigentümer kleiner Altbauten ist die wichtigste Änderung der Wegfall des Bedarfsausweis-Zwangs. Bis Ende 2026 brauchen Wohngebäude mit weniger als ${H.P.recht.we_bedarf_unter} Wohnungen, deren Bauantrag vor dem 1. November 1977 gestellt wurde, einen Bedarfsausweis, es sei denn, sie erreichen den Stand der Wärmeschutzverordnung von 1977. Ab 2027 darf jedes reine Wohngebäude einen Verbrauchsausweis haben. Wer nicht unter Zeitdruck steht, kann den günstigeren Ausweis also abwarten.</p>
<h2>Die Effizienzklassen</h2>
<p>Die Klasse ergibt sich aus der Endenergie je Quadratmeter Nutzfläche und Jahr. Grenzen nach ${H.src('anlage10', 'Anlage 10 GModG')}; sie bleiben 2027 für Wohngebäude unverändert. Für Nichtwohngebäude führt das neue Recht eine eigene Skala ein.</p>
${klassenTabelle(H)}
<p>Eine schlechte Klasse ist kein Verbot und keine Sanierungspflicht. Sie wirkt aber auf den Preis beim Verkauf und auf die Nebenkosten der Mieter. Wo Ihr Haus steht, schätzt ${H.a('energieeffizienzklasse-haus', 'der Klassen-Rechner')} aus Ihrem Verbrauch.</p>
<h2>Was ein Energieausweis kostet</h2>
<p>Der Preis ist nicht gesetzlich geregelt. Der ${H.src('adac', 'ADAC')} nennt als Richtwerte (Stand 29.07.2026) für einen Verbrauchsausweis ${H.eur(H.P.preise.verbrauch_efh[0])} bis ${H.eur(H.P.preise.verbrauch_efh[1])} beim Einfamilienhaus, für einen Bedarfsausweis ${H.eur(H.P.preise.bedarf_efh[0])} bis ${H.eur(H.P.preise.bedarf_efh[1])}. Die ${H.src('vzKosten', 'Verbraucherzentrale')} warnt vor Angeboten unter ${H.eur(H.P.preise.vz_billig)}. Online-Ausweise sind zulässig, wenn ein berechtigter Aussteller die Daten prüft. Was ein Angebot taugt, prüfen ${H.a('energieausweis-kosten', 'der Kostenrechner')} und ${H.a('energieausweis-online-erstellen', 'der Online-Check')}.</p>
<h2>Vom Ausweis zur Sanierung: der BAFA-Zuschuss</h2>
<p>Wer nach dem Ausweis dämmt oder Fenster tauscht, bekommt einen Zuschuss aus der ${H.src('begem', 'Bundesförderung für effiziente Gebäude, Einzelmaßnahmen')} (BEG EM). Die Richtlinie vom 17. August 2026 gilt bis Ende 2030. Für die Gebäudehülle und Anlagentechnik außer Heizung zahlt das BAFA ${H.pct(B.satz_huelle, 0)}. Förderfähig sind höchstens folgende Kosten je Gebäude und Kalenderjahr:</p>
${grenzenTabelle(H)}
<p>Mit einem individuellen Sanierungsfahrplan (iSFP) gibt es ${H.pct(B.isfp_bonus, 0)} mehr, aber nur auf den Teil der Kosten, der über der Grenze ohne iSFP liegt, und nur wenn diese Grenze erreicht wird. Für ein Einfamilienhaus heißt das: erst ab ${H.eur(H.M.hoechstgrenze(1, false))} Kosten im Jahr bringt der Fahrplan einen Bonus. Im Beispiel kosten Fassade und Fenster ${H.eur(b.z.summe)}: ohne iSFP ${H.eur(b.o.zuschuss)} Zuschuss, mit iSFP ${H.eur(b.z.zuschuss)}. Viele Ratgeber beschreiben den Bonus noch als Aufschlag auf alle Kosten; das stimmt seit der Richtlinie 2026 nicht mehr. Den genauen Betrag rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}, den verbleibenden Rahmen ${H.a('bafa-einzelmassnahmen', 'der Rechner zur Höchstgrenze')}.</p>
<p>Angekündigt ist ein Bonus für die energetisch schlechtesten Gebäude (Worst Performing Buildings, WPB): ${H.pct(B.wpb_bonus, 0)} mehr für Dämmung, nur mit iSFP. Das ${H.src('bafaHuelle', 'BAFA')} nennt als Start »voraussichtlich« das erste Quartal 2027; ein Datum gibt es nicht. Solange er nicht beantragt werden kann, rechnen wir ihn nicht in den Zuschuss ein. Den Stand zeigt ${H.a('fassadendaemmung-kosten', 'der Rechner zur Fassadendämmung')}.</p>
<p>Wichtig für alle Zuschüsse: Antrag vor Vorhabenbeginn. Bei Antragstellung muss ein Liefer- oder Leistungsvertrag vorliegen, der unter der Bedingung der Förderzusage geschlossen ist. Planung und Energieberatung dürfen vorher stattfinden.</p>
<h2>Energieberatung und Baubegleitung</h2>
<p>Den Sanierungsfahrplan erstellt ein Energieberater aus der Expertenliste. Das ${H.src('bafaEbw', 'BAFA')} übernimmt ${H.pct(H.P.ebw.satz, 0)} des Honorars, höchstens ${H.eur(H.P.ebw.max_12)} bei Ein- und Zweifamilienhäusern und ${H.eur(H.P.ebw.max_3)} ab drei Wohnungen. Ob sich der Fahrplan rechnet, zeigt ${H.a('sanierungsfahrplan', 'der iSFP-Rechner')}, den Zuschuss ${H.a('isfp-foerderung', 'die Seite zur iSFP-Förderung')}. Für Fachplanung und Baubegleitung gibt es zusätzlich ${H.pct(B.fachplanung_satz, 0)} Zuschuss, siehe ${H.a('energieberater-kosten', 'Energieberater-Kosten')}.</p>
<h2>Bauteile: Fenster, Dach, Fassade</h2>
<h3>Fenster</h3>
<p>Jede Maßnahme muss technische Mindestwerte erreichen. Neue Fenster dürfen einen Uw-Wert von höchstens ${H.num(H.P.tma.fenster, 2)} W/(m²K) haben, Dachfenster ${H.num(H.P.tma.dachfenster, 2)}. Ob Ihre Fenster passen, prüft ${H.a('fenster-foerderung', 'der Fenster-Rechner')}. Selbstnutzer können statt des Zuschusses den Steuerbonus nach ${H.src('estg35c', '§ 35c EStG')} wählen: ${H.pct(H.P.st35c.s[0], 0)}, ${H.pct(H.P.st35c.s[1], 0)} und ${H.pct(H.P.st35c.s[2], 0)} über drei Jahre. Was mehr bringt, vergleicht ${H.a('fenster-austauschen-kosten', 'der Rechner zum Fenstertausch')}.</p>
<h3>Dach</h3>
<p>Für das Dach gilt eine gesetzliche Nachrüstpflicht: die oberste Geschossdecke muss gedämmt sein, wenn sie den Mindestwärmeschutz nicht erfüllt. In Ein- und Zweifamilienhäusern, die der Eigentümer am 1. Februar 2002 selbst bewohnte, trifft die Pflicht erst den nächsten Eigentümer, mit ${H.P.recht.geschoss_frist_jahre} Jahren Frist. Den Stichtag rechnet ${H.a('dach-sanieren-kosten', 'der Rechner zur Dachsanierung')}.</p>
<h2>Komplettsanierung mit der KfW</h2>
<p>Wer das ganze Haus auf einen Effizienzhaus-Standard bringt, nimmt den ${H.src('kfw261', 'KfW-Kredit 261')} mit Tilgungszuschuss statt der Einzelmaßnahmen. Seit September 2026 gibt es für Effizienzhaus 85 und 70 keinen Grund-Tilgungszuschuss mehr; für Effizienzhaus 55 sind es ${H.pct(H.P.kfw261.tz['55'], 0)}, für 40 ${H.pct(H.P.kfw261.tz['40'], 0)}, plus Boni. ${H.a('kfw-261', 'Der KfW-261-Rechner')} rechnet den Zuschuss, ${H.a('kfw-foerderung-sanierung', 'der Vergleich KfW gegen BAFA')} zeigt, welcher Weg mehr bringt.</p>
<h2>Wie wir rechnen</h2>
<p>Jeder Wert dieser Website kommt aus dem Gesetzestext, der Förderrichtlinie oder dem Merkblatt, die wir gelesen und verlinkt haben; die Quellen stehen unter jedem Rechner. Wo es keinen amtlichen Wert gibt, etwa beim Preis eines Ausweises, sagen wir das und nennen die Herkunft. Heizungstausch und Photovoltaik behandeln wir nicht. Die Rechner ersetzen weder den Energieausweis noch den Förderbescheid; verbindlich ist allein, was das BAFA oder die KfW bewilligt. Mehr dazu auf ${H.a('method', 'Methode und Quellen')}.</p>
<h2>Fünf verbreitete Irrtümer</h2>
<ol>
<li><strong>»Das GModG ist nur ein Entwurf.«</strong> Falsch. Das Gesetz ist ausgefertigt, im Bundesgesetzblatt verkündet und teilweise schon in Kraft. Für den Energieausweis zählt der 1. Januar 2027; bis dahin gelten die bisherigen Regeln, nur unter neuem Namen.</li>
<li><strong>»Ab 2027 brauchen alte Häuser vor 1977 weiter einen Bedarfsausweis.«</strong> Falsch. Viele Seiten übernehmen die alte Regel unverändert. Das neue Recht verlangt den Bedarfsausweis nur noch für Gebäude, die nicht ausschließlich dem Wohnen dienen. Ein reines Wohnhaus darf ab 2027 einen Verbrauchsausweis haben, unabhängig vom Baujahr.</li>
<li><strong>»Mit Sanierungsfahrplan gibt es auf alles fünf Prozentpunkte mehr.«</strong> Seit der Richtlinie von 2026 nicht mehr. Der Bonus gilt nur auf den Teil der Kosten über der Höchstgrenze ohne Fahrplan. Wer in einem Jahr weniger investiert, bekommt mit Fahrplan keinen Cent mehr Zuschuss, wohl aber einen Plan für die nächsten Etappen.</li>
<li><strong>»Mit einem neuen Gesetz verliert mein Ausweis die Gültigkeit.«</strong> Falsch. Ein vor 2027 ausgestellter Ausweis gilt bis zum Ende seiner Laufzeit weiter, auch beim Verkauf und bei der Vermietung im Jahr 2027 oder später. Neu ist nur, was in Anzeigen stehen muss, und auch das nur für neue Ausweise.</li>
<li><strong>»Ein Online-Ausweis ist immer unseriös.«</strong> Auch das stimmt so nicht. Entscheidend ist, dass ein berechtigter Aussteller die Angaben prüft, der Ausweis eine Registriernummer trägt und das Gebäude den gewählten Ausweistyp haben darf. Der Aussteller muss das Haus außerdem begehen oder Fotos auswerten. Ein sehr niedriger Preis ist ein Warnzeichen, kein Beweis.</li>
</ol>
<h2>Checkliste vor Verkauf oder Vermietung</h2>
<ol>
<li>Prüfen Sie zuerst das Ausstellungsdatum: läuft der Ausweis vor dem geplanten Vertrag ab, bestellen Sie rechtzeitig einen neuen.</li>
<li>Klären Sie, welcher Typ zulässig ist, und sammeln Sie die Heizkostenabrechnungen oder die Baupläne.</li>
<li>Übernehmen Sie die Pflichtangaben wörtlich in die Anzeige.</li>
<li>Legen Sie den Ausweis bei der Besichtigung aus und übergeben Sie nach dem Vertragsschluss das Original oder eine Kopie.</li>
<li>Bewahren Sie einen Nachweis über die Vorlage auf, etwa eine Empfangsbestätigung im Mietvertrag.</li>
</ol>`;
  },
};

const en: PageText = {
  slug: '',
  nav: 'Home',
  card: 'Validity, duty, certificate type and renovation grants, under the 2026 rules and from 2027.',
  title: 'Energy certificate Germany 2026 and 2027: validity, grants',
  description: 'German energy certificate (Energieausweis): how long it is valid, who needs one, which type, what the GModG changes from 2027, BAFA and KfW renovation grants.',
  h1: 'Energy certificate calculator: validity, duty and grants',
  intro: 'Enter the issue date of your energy certificate. The calculator shows how long it is valid and which rules a new one would follow. Below: what owners in Germany need to know about certificates and renovation grants in 2026 and 2027.',
  resume: (H) => {
    const b = bsp(H);
    return `A German energy certificate (Energieausweis) is valid for ${H.P.recht.gueltigkeit_jahre} years from issue. It is mandatory on sale, new letting and new construction, and from 2027 also when a lease is extended. The legal basis is the Building Modernisation Act (GModG), the name of the former Buildings Energy Act since 29 July 2026. The amending act has been published in the Federal Law Gazette (${H.P.recht.bgbl}); the new certificate rules apply from 1 January 2027. The certificate then becomes digital, the demand-certificate requirement for older small homes disappears, and two years of consumption data are enough. <!--ex-->Our example: a house from ${b.V.baujahr} with ${H.num(b.V.wohnflaeche)} m² and a certificate from March ${b.V.ausstellJahr}; it expires in March ${b.g.bisJahr}. For the façade and windows BAFA pays a ${H.pct(H.P.beg.satz_huelle, 0)} grant, more with a renovation roadmap: here €${H.num(b.z.zuschuss)} instead of €${H.num(b.o.zuschuss)}.<!--/ex-->`;
  },
  faqs: (H) => [
    { q: 'How long is an energy certificate valid?', a: `${H.P.recht.gueltigkeit_jahre} years from the issue date printed at the top. This applies to consumption and demand certificates alike, and still after the 2027 reform. Old certificates stay valid until they expire; nobody has to order a new one because of the new law unless a trigger such as a sale or letting arises.` },
    { q: 'Is the GModG already law or only a draft?', a: `It is law in force. The act was signed on 23 July 2026 and published on 28 July 2026 (${H.P.recht.bgbl}). Article 1 has applied since 29 July 2026 and renames the former GEG. The new certificate rules in Article 2 apply from 1 January 2027.` },
    { q: 'Do I have to replace my old certificate in 2027?', a: 'No. A certificate issued before 2027 remains valid until the end of its term and may still be shown on sale and letting. In property adverts, the former mandatory details continue to apply to such certificates. Only when it expires and a trigger arises do you need a new one under the new rules.' },
    { q: 'Consumption or demand certificate: which is better?', a: 'A consumption certificate is cheaper but reflects how the occupants heat. A demand certificate is calculated from the building fabric and systems and is neutral. Up to end-2026 the demand type is mandatory for many older houses. From 2027 purely residential buildings may choose freely; owners planning a renovation still benefit from the demand type.' },
    { q: 'Does the certificate help with grants?', a: 'Only indirectly. For the BAFA grant and the KfW loan, what counts is the technical project description and, for bonuses, a renovation roadmap, not the certificate. But the certificate shows where the house stands, and a poor class is often the signal that insulation and new windows will pay off.' },
    { q: 'Who may issue an energy certificate?', a: 'People with a statutory issuing qualification: among others architects, civil engineers, certain master craftsmen and technicians with extra training, and energy advisers. Every certificate gets a registration number. The issuer must visit the building or obtain photographs of it that allow an assessment.' },
  ],
  body: (H) => {
    const b = bsp(H);
    const B = H.P.beg;
    return `<h2>The energy certificate in two minutes</h2>
<p>An energy certificate documents a building’s energy demand or energy consumption. It places the house on a scale from A+ to H, names the heating system and fuel, and contains renovation recommendations. It covers the whole building, not a single flat. The rules are in the ${H.src('gmodg', 'Building Modernisation Act')}, from ${H.src('gmodg79', 'section 79')}. A certificate is valid for ${H.P.recht.gueltigkeit_jahre} years; a new one is needed earlier if a major alteration requires a fresh calculation.</p>
<p>There are two types. The ${H.a('verbrauchsausweis-erstellen', 'consumption certificate')} takes the bills of recent years and converts them per square metre. The ${H.a('bedarfsausweis', 'demand certificate')} calculates from walls, roof, windows and heating what the house needs under standard conditions. Which one you need depends, up to end-2026, on the year of construction and the number of homes, and from 2027 only on the use. The ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'consumption or demand certificate')} tool tells you in three questions.</p>
<p>One example house runs through the whole site: a detached house from ${b.V.baujahr} with ${H.num(b.V.wohnflaeche)} m² of living space, a certificate from March ${b.V.ausstellJahr} and an energy value of ${H.num(b.V.kennwert)} kWh/(m²·a), which is class ${H.M.klasse(b.V.kennwert).klasse}. The owners plan façade insulation for €${H.num(b.V.daemmung)} and new windows for €${H.num(b.V.fenster)}.</p>
<h2>When a certificate is mandatory</h2>
<p>The duty is tied to a trigger. Anyone who sells, lets anew, leases out or leases must show the certificate to prospective buyers or tenants at the viewing at the latest and hand it over after the contract. Anyone who builds has it issued on completion. From 2027 extending a lease is added. Small buildings are exempt, and listed buildings are too until end-2026. Without a certificate, fines of up to €${H.num(H.P.recht.bussgeld_ausweis)} apply under ${H.src('gmodg108', 'section 108 GModG')}. The individual check is done by ${H.a('energieausweis-pflicht', 'the duty tool')}; the steps of a sale are on ${H.a('energieausweis-hausverkauf', 'the page on selling a house')}.</p>
<p>Property adverts must also carry mandatory details: type of certificate, energy value, main fuel, year of construction and efficiency class. For certificates issued from 2027 the list is: type of certificate, issue date, annual primary energy demand, efficiency class, year of construction and main fuels. For certificates issued before 2027, the former list still applies. The rule is in ${H.src('gmodg87', 'section 87 GModG')}.</p>
<h2>What changes on 1 January 2027</h2>
<p>The ${H.src('bgbl226', 'act amending the Buildings Energy Act')} of 23 July 2026 is no longer a draft: it has been published in the Federal Law Gazette. Article 1 has applied since 29 July 2026 and gives the act its new name. Article 2 transposes the certificate requirements of the EU buildings directive from 1 January 2027. The table summarises the differences; details are on ${H.a('energieausweis-2027', 'our page on the 2027 certificate')}.</p>
${wechselTabelle(H)}
<p>For owners of small older houses, the key change is the end of the compulsory demand certificate. Up to end-2026, residential buildings with fewer than ${H.P.recht.we_bedarf_unter} homes whose planning application was filed before 1 November 1977 need a demand certificate unless they meet the 1977 thermal insulation standard. From 2027 any purely residential building may use a consumption certificate. Owners under no time pressure can wait for the cheaper type.</p>
<h2>The efficiency classes</h2>
<p>The class follows from final energy per square metre of usable floor area per year. Bounds under ${H.src('anlage10', 'annex 10 GModG')}; they remain unchanged for residential buildings in 2027. Non-residential buildings get their own scale under the new rules.</p>
${klassenTabelle(H)}
<p>A poor class is neither a ban nor a renovation duty. It does affect the sale price and tenants’ running costs. Where your house stands is estimated from your consumption by ${H.a('energieeffizienzklasse-haus', 'the class tool')}.</p>
<h2>What a certificate costs</h2>
<p>Prices are not regulated. ${H.src('adac', 'ADAC')} gives as guide values (as of 29 July 2026) €${H.num(H.P.preise.verbrauch_efh[0])} to €${H.num(H.P.preise.verbrauch_efh[1])} for a consumption certificate on a detached house and €${H.num(H.P.preise.bedarf_efh[0])} to €${H.num(H.P.preise.bedarf_efh[1])} for a demand certificate. The ${H.src('vzKosten', 'consumer advice centre')} warns about offers below €${H.num(H.P.preise.vz_billig)}. Online certificates are lawful if a qualified issuer checks the data. Whether an offer holds up is checked by ${H.a('energieausweis-kosten', 'the cost tool')} and ${H.a('energieausweis-online-erstellen', 'the online check')}.</p>
<h2>From certificate to renovation: the BAFA grant</h2>
<p>Owners who insulate or replace windows after the certificate get a grant from the ${H.src('begem', 'federal programme for efficient buildings, individual measures')} (BEG EM). The guideline of 17 August 2026 runs until end-2030. For the building envelope and systems other than heating, BAFA pays ${H.pct(B.satz_huelle, 0)}. Eligible cost per building and calendar year is capped as follows:</p>
${grenzenTabelle(H)}
<p>With an individual renovation roadmap (iSFP) there is ${H.pct(B.isfp_bonus, 0)} more, but only on the part of the cost above the ceiling without an iSFP, and only if that ceiling is reached. For a detached house this means the roadmap brings a bonus only from €${H.num(H.M.hoechstgrenze(1, false))} of cost in a year. In the example, façade and windows cost €${H.num(b.z.summe)}: €${H.num(b.o.zuschuss)} grant without an iSFP, €${H.num(b.z.zuschuss)} with one. Many guides still describe the bonus as a top-up on all costs; that has been wrong since the 2026 guideline. The exact amount is worked out by ${H.a('bafa-foerderung', 'the BAFA tool')}, the remaining room by ${H.a('bafa-einzelmassnahmen', 'the ceiling tool')}.</p>
<p>A bonus for the worst-performing buildings (WPB) is announced: ${H.pct(B.wpb_bonus, 0)} more for insulation, only with an iSFP. ${H.src('bafaHuelle', 'BAFA')} gives the first quarter of 2027 as the “expected” start; there is no date. Until it can be applied for, we do not count it in the grant. The current position is shown by ${H.a('fassadendaemmung-kosten', 'the façade insulation tool')}.</p>
<p>Important for every grant: apply before the project starts. When you apply, a supply contract concluded subject to the grant approval must already exist. Planning and energy advice may take place beforehand.</p>
<h2>Energy advice and site supervision</h2>
<p>The renovation roadmap is drawn up by an adviser from the official expert list. ${H.src('bafaEbw', 'BAFA')} covers ${H.pct(H.P.ebw.satz, 0)} of the fee, capped at €${H.num(H.P.ebw.max_12)} for one- and two-family houses and €${H.num(H.P.ebw.max_3)} from three homes. Whether the roadmap pays is shown by ${H.a('sanierungsfahrplan', 'the iSFP tool')}, the grant by ${H.a('isfp-foerderung', 'the page on iSFP funding')}. Specialist planning and site supervision get an additional ${H.pct(B.fachplanung_satz, 0)} grant, see ${H.a('energieberater-kosten', 'energy adviser costs')}.</p>
<h2>Building parts: windows, roof, façade</h2>
<h3>Windows</h3>
<p>Each measure must meet technical minimum values. New windows may have a Uw value of at most ${H.num(H.P.tma.fenster, 2)} W/(m²K), roof windows ${H.num(H.P.tma.dachfenster, 2)}. Whether yours qualify is checked by ${H.a('fenster-foerderung', 'the window tool')}. Owner-occupiers may choose the tax credit under ${H.src('estg35c', 'section 35c of the Income Tax Act')} instead of the grant: ${H.pct(H.P.st35c.s[0], 0)}, ${H.pct(H.P.st35c.s[1], 0)} and ${H.pct(H.P.st35c.s[2], 0)} over three years. Which pays more is compared by ${H.a('fenster-austauschen-kosten', 'the window replacement tool')}.</p>
<h3>Roof</h3>
<p>The roof is subject to a statutory retrofit duty: the top-floor ceiling must be insulated if it misses the minimum thermal protection. In one- and two-family houses the owner lived in on 1 February 2002, the duty only falls on the next owner, with a ${H.P.recht.geschoss_frist_jahre}-year deadline. The date is worked out by ${H.a('dach-sanieren-kosten', 'the roof tool')}.</p>
<h2>Whole-house renovation with KfW</h2>
<p>Owners who bring the whole house up to an efficiency house standard take ${H.src('kfw261', 'KfW loan 261')} with a repayment grant instead of individual measures. Since September 2026 efficiency houses 85 and 70 get no basic repayment grant; level 55 gets ${H.pct(H.P.kfw261.tz['55'], 0)}, level 40 ${H.pct(H.P.kfw261.tz['40'], 0)}, plus bonuses. ${H.a('kfw-261', 'The KfW 261 tool')} works out the grant, and ${H.a('kfw-foerderung-sanierung', 'the KfW versus BAFA comparison')} shows which route pays more.</p>
<h2>How we calculate</h2>
<p>Every value on this site comes from the statute, the funding guideline or the information sheet, which we have read and linked; sources are listed under each tool. Where no official value exists, such as the price of a certificate, we say so and name the origin. We do not cover heating replacement or solar panels. The tools replace neither the certificate nor the grant notice; only what BAFA or KfW approves is binding. More on ${H.a('method', 'method and sources')}.</p>
<h2>Using the site in English</h2>
<p>The German terms matter when you deal with issuers, banks and authorities, so we keep them next to the English ones. Energieausweis is the energy certificate; Verbrauchsausweis and Bedarfsausweis are the consumption and demand types. BAFA is the federal office that pays the individual-measures grant; KfW is the state development bank that runs the efficiency house loan. A Sanierungsfahrplan, or iSFP, is the individual renovation roadmap. Applications to BAFA are filed online in German, usually with the help of an energy adviser or the installer. Every tool on this site exists in German and English with the same figures, so you can switch language to show a result to a German-speaking partner, adviser or tradesperson without recalculating anything.</p>`;
  },
};

export const HOME: { de: PageText; en: PageText; sources: SourceKey[] } = {
  de, en,
  sources: ['bgbl226', 'gmodg', 'gmodg79', 'gmodg80', 'gmodg82', 'gmodg87', 'gmodg108', 'anlage10', 'begem', 'bafaHuelle', 'bafaEbw', 'kfw261', 'estg35c', 'adac', 'vzKosten'],
};
