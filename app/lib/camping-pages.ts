export type CampingPage = 'home' | 'camping' | 'mobile' | 'destination' | 'theme';
export const destinations = [
 {slug:'italien',country:'Italien',description:'Gardasee, Adria und die Küsten des Südens',icon:'sea'},
 {slug:'kroatien',country:'Kroatien',description:'Adriaküste, Inseln und türkisblaues Meer',icon:'sea'},
 {slug:'frankreich',country:'Frankreich',description:'Atlantik, Provence und Mittelmeer',icon:'beach'},
 {slug:'deutschland',country:'Deutschland',description:'Seen, Berge, Nordsee und Ostsee',icon:'lake'},
 {slug:'niederlande',country:'Niederlande',description:'Dünen, Küste und naturnahe Plätze',icon:'beach'},
 {slug:'spanien',country:'Spanien',description:'Mittelmeer, Atlantik und sonnige Regionen',icon:'sea'},
 {slug:'oesterreich',country:'Österreich',description:'Bergwelten und alpine Seen',icon:'mountains'},
 {slug:'daenemark',country:'Dänemark',description:'Küsten, Inseln und Natur',icon:'sea'},
 {slug:'belgien',country:'Belgien',description:'Ardennen und Nordseeküste',icon:'leaf'},
 {slug:'schweden',country:'Schweden',description:'Wälder, Schären und Seen',icon:'lake'},
 {slug:'slowenien',country:'Slowenien',description:'Alpen, Flüsse und Küste',icon:'mountains'},
 {slug:'luxemburg',country:'Luxemburg',description:'Täler und Wälder',icon:'leaf'},
 {slug:'tschechien',country:'Tschechien',description:'Landschaften und Seen',icon:'lake'},
 {slug:'norwegen',country:'Norwegen',description:'Fjorde und Berglandschaften',icon:'mountains'},
 {slug:'portugal',country:'Portugal',description:'Atlantik und Küsten',icon:'sea'},
 {slug:'schweiz',country:'Schweiz',description:'Alpen und klare Seen',icon:'mountains'},
 {slug:'grossbritannien',country:'Großbritannien',description:'Küste und ländliche Regionen',icon:'leaf'},
 {slug:'polen',country:'Polen',description:'Ostsee und Seenlandschaften',icon:'lake'},
 {slug:'montenegro',country:'Montenegro',description:'Adria und Berge',icon:'mountains'},
 {slug:'rumaenien',country:'Rumänien',description:'Karpaten und Natur',icon:'mountains'},
 {slug:'ungarn',country:'Ungarn',description:'Balaton und Landschaften',icon:'lake'},
 {slug:'griechenland',country:'Griechenland',description:'Mittelmeer und Küste',icon:'sea'},
 {slug:'finnland',country:'Finnland',description:'Wälder und Seen',icon:'lake'},
 {slug:'san-marino',country:'San Marino',description:'Hügel und historische Orte',icon:'city'},
 {slug:'bosnien-herzegowina',country:'Bosnien-Herzegowina',description:'Berge, Flüsse und Natur',icon:'mountains'},
 {slug:'estland',country:'Estland',description:'Ostsee und Wälder',icon:'leaf'},
 {slug:'albanien',country:'Albanien',description:'Adria, Ionisches Meer und Berge',icon:'sea'}
] as const;
export type CampingDestination = typeof destinations[number];
export function destinationBySlug(slug:string){return destinations.find(item=>item.slug===slug);}
