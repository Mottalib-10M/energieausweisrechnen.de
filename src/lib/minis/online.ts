import { P } from '../engine';
import { T, eur, lien, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const yn = (l: L) => [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein / weiß nicht', 'No / not sure') }];
export default (l: L): MiniSpec => ({
  title: T(l, 'Ist Ihr Online-Ausweis rechtssicher?', 'Is your online certificate sound?'),
  cta: T(l, 'Welche Abrechnungen Sie brauchen', 'Which bills you need'),
  exemple: T(l, 'Beispiel: Online-Angebot für 49 €, Aussteller genannt, keine Fotos verlangt', 'Example: online offer at €49, issuer named, no photos requested'),
  inputs: [
    { id: 'aussteller', label: T(l, 'Name und Qualifikation des Ausstellers genannt?', 'Issuer named with qualification?'), def: 1, options: yn(l) },
    { id: 'register', label: T(l, 'Registriernummer im Ausweis?', 'Registration number on it?'), def: 1, options: yn(l) },
    { id: 'fotos', label: T(l, 'Begehung oder Fotos des Hauses verlangt?', 'Site visit or photos requested?'), def: 0, options: yn(l) },
    { id: 'artok', label: T(l, 'Darf Ihr Haus diesen Ausweistyp haben?', 'Is this type allowed for your building?'), def: 1, options: yn(l) },
    { id: 'preis', label: T(l, 'Preis', 'Price'), def: 49, unit: '€', max: 100000 },
  ],
  run: (v) => {
    const probleme: Array<[string, string]> = [];
    if (!v.aussteller) probleme.push([T(l, 'Aussteller', 'Issuer'), T(l, `muss berechtigt sein; sonst bis ${eur(P.recht.bussgeld_ausweis, l)} Bußgeld für den Aussteller`, `must be qualified; otherwise up to ${eur(P.recht.bussgeld_ausweis, l)} fine for the issuer`)]);
    if (!v.register) probleme.push([T(l, 'Registriernummer', 'Registration number'), T(l, 'Pflichtangabe; ohne sie ist der Ausweis nicht korrekt ausgestellt', 'mandatory; without it the certificate is defective')]);
    if (!v.fotos) probleme.push([T(l, 'Begehung oder Fotos', 'Visit or photos'), T(l, 'gesetzlich vorgeschrieben', 'required by law')]);
    if (!v.artok) probleme.push([T(l, 'Ausweistyp', 'Type'), T(l, 'falscher Typ = Vorlagepflicht nicht erfüllt', 'wrong type = duty not met')]);
    if (v.preis > 0 && v.preis < P.preise.vz_billig) probleme.push([T(l, 'Preis', 'Price'), T(l, `unter ${eur(P.preise.vz_billig, l)}: Warnzeichen der Verbraucherzentrale`, `below ${eur(P.preise.vz_billig, l)}: consumer advice warning sign`)]);
    return {
      verdict: true,
      reponse: probleme.length ? T(l, `${probleme.length} ${probleme.length === 1 ? 'Schwachstelle' : 'Schwachstellen'}`, `${probleme.length} weak ${probleme.length === 1 ? 'point' : 'points'}`) : T(l, 'Keine Schwachstelle gefunden', 'No weak point found'),
      ensuite: probleme.length ? { texte: T(l, `Klären Sie vor der Bestellung: ${probleme.map((p) => p[0]).join(', ')}. Ein Ausweis mit solchen Mängeln erfüllt die Pflicht bei Verkauf oder Vermietung nicht.`, `Clear up before ordering: ${probleme.map((p) => p[0]).join(', ')}. A certificate with such defects does not meet the duty when selling or letting.`), lien: lien(l, 'Welcher Ausweis für Ihr Haus', 'Which certificate for your house', 'verbrauchsausweis-oder-bedarfsausweis') }
        : { texte: T(l, 'Halten Sie Fotos des Hauses und Ihre Unterlagen bereit. Prüfen Sie im fertigen Ausweis Name des Ausstellers und Registriernummer.', 'Have photos of the house and your documents ready. In the finished certificate, check the issuer’s name and the registration number.') },
      head: [T(l, 'Geprüfte Punkte', 'Points checked'), '5'],
      rows: probleme.length ? probleme : [[T(l, 'Ergebnis', 'Result'), T(l, 'Angaben vollständig', 'details complete')]],
      sources: T(l, '§§ 83, 84, 85, 88, 98, 108 GModG; Verbraucherzentrale, Stand 09.10.2025', 'ss. 83, 84, 85, 88, 98, 108 GModG; consumer advice centre, 9 Oct 2025'),
    };
  },
});
