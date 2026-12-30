// Camping is the only public inventory in this preview. A mobilheim is a
// property-level capability, never an assumed room type or live availability.
export const campingFeatures = {
  camping_mobile_home: 'Mobilheime vorhanden',
  camping_tent: 'Zeltstellplätze',
  camping_caravan: 'Wohnwagenstellplätze',
  camping_motorhome: 'Wohnmobilstellplätze',
  camping_campervan: 'Campervan-Stellplätze',
  camping_glamping: 'Glamping',
  camping_bungalow: 'Camping-Bungalows',
  camping_lodge: 'Camping-Lodges',
  camping_rooftop_tent: 'Dachzelt',
  camping_electricity: 'Stromanschluss',
  camping_water_connection: 'Wasseranschluss',
  camping_shop: 'Camping-Shop',
  camping_restaurant: 'Camping-Restaurant',
} as const;
export type CampingMode = 'all' | 'mobile_home';
const countries = new Set(['albanien','andorra','belgien','bosnien-herzegowina','bosnien und herzegowina','bulgarien','daenemark','deutschland','estland','finnland','frankreich','griechenland','grossbritannien','irland','island','italien','kosovo','kroatien','lettland','liechtenstein','litauen','luxemburg','malta','moldau','monaco','montenegro','niederlande','nordmazedonien','norwegen','oesterreich','polen','portugal','rumaenien','san marino','schweden','schweiz','serbien','slowakei','slowenien','spanien','tschechien','tuerkei','ukraine','ungarn','vatikanstadt','vereinigtes koenigreich','weissrussland','belarus','zypern','russland']);
export function normalizedCountry(value: unknown): string {
  return String(value??'').trim().toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
}
export function europeanCountry(value: unknown): boolean { return countries.has(normalizedCountry(value)); }
export function campingListing(item: { accommodation_type?: string|null; country?: string|null }): boolean {
  return item.accommodation_type==='campsite' && europeanCountry(item.country);
}
export function mobileHomeRequested(query: string): boolean {
  const clean=query.replace(/\b(?:ohne|kein(?:e|en|er|es)?|nicht\s+mit)\s+(?:Mobilheim(?:e|en|s)?|Mobile[ -]Homes?)\b/gi,'');
  return /\b(?:Mobilheim(?:e|en|s)?|Mobile[ -]Homes?)\b/i.test(clean);
}
export function nonCampingRequested(query: string): boolean {
  const clean=query.replace(/\b(?:ohne|kein(?:e|en|er|es)?|statt)\s+(?:Hotels?|Ferienwohnung(?:en)?|Ferienh(?:aus|aeuser|äuser)|Hostels?|Pensionen?|Flugreisen?|Busreisen?)\b/gi,'');
  return /\b(?:Hotels?|Ferienwohnung(?:en)?|Ferienh(?:aus|aeuser|äuser)|Hostels?|Pensionen?|Flugreisen?|Busreisen?)\b/i.test(clean)
    && !/\b(?:Camping(?:platz|plätze|plätzen|urlaub)?|Stellpl(?:atz|ätze)|Mobilheim(?:e|en|s)?|Mobile[ -]Homes?|Zelt(?:platz|e)?|Wohnmobil(?:e)?|Wohnwagen|Camper(?:van)?|Glamping)\b/i.test(clean);
}
export function scopeCampingParams(input: URLSearchParams, mode: CampingMode='all', query=''): URLSearchParams {
  const params=new URLSearchParams(input);
  const type=params.getAll('type');
  if(type.length>1 || (type.length && type[0]!=='campsite')) throw new Error('LÜDIGO sucht ausschließlich Campingplätze und Mobilheime in Europa.');
  if(params.has('country')&&!europeanCountry(params.get('country'))) throw new Error('LÜDIGO konzentriert sich auf europäische Campingziele. Bitte wähle ein europäisches Land.');
  params.set('type','campsite');
  if(mode==='mobile_home'||mobileHomeRequested(query)){
    if(!params.getAll('must_feature').includes('camping_mobile_home'))params.append('must_feature','camping_mobile_home');
  }
  return params;
}
