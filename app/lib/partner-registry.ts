export const partnerRegistry=[
 {key:'camping_info',name:'camping.info',focus:'Campingplätze & Stellplätze',program:'https://www.camping.info/de/info/partnerprogramm',network:'Awin',existing:true},
 {key:'eurocamp',name:'Eurocamp',focus:'Mobilheime & Familiencamping',program:'https://www.eurocamp.de/information/eurocamp/partnerprogramm',network:'Awin',existing:false},
 {key:'acsi',name:'ACSI',focus:'Campingplätze & Stellplätze',program:'https://www.acsi.eu/de/werden-sie-affiliate-partner/',network:'Nach Freischaltung bestätigen',existing:false},
 {key:'suncamp',name:'Suncamp',focus:'Mobilheime & Glamping',program:'https://www.acsi.eu/de/werden-sie-affiliate-partner/',network:'Nach Freischaltung bestätigen',existing:false},
 {key:'allcamps',name:'Allcamps',focus:'Camping & Mietunterkünfte',program:'https://www.allcamps.de/',network:'Kooperation anfragen',existing:false},
 {key:'pincamp',name:'PiNCAMP',focus:'Campingplätze in Europa',program:'https://www.pincamp.de/',network:'Kooperation anfragen',existing:false},
] as const;
export type PartnerKey=typeof partnerRegistry[number]['key'];
export const partnerKeyFor=(name:unknown):PartnerKey|null=>partnerRegistry.find(p=>p.name.toLowerCase()===String(name??'').toLowerCase())?.key??null;
