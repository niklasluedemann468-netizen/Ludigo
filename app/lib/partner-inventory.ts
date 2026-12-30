import 'server-only';
import rows from '../data/partner-inventory.json';
import {partnerRegistry,type PartnerKey} from './partner-registry';
import {europeanCountry} from './search/camping-scope';
import {knownFeatures} from './search/catalog';
import type {SearchResult} from './accommodation-types';
type NativeOffer={price:number;currency:string;check_in:string;check_out:string;guests:number;unit:string;booking_until:string;checked_at:string;affiliate_url:string;};
export type VerifiedOffer=NativeOffer & {listing:SearchResult};
type InventoryEntry={listing:SearchResult;offer:NativeOffer|null;partner:PartnerKey};
const asText=(v:unknown,max=250)=>typeof v==='string'&&v.trim()&&v.length<=max?v.trim():null;
const num=(v:unknown)=>typeof v==='number'&&Number.isFinite(v)?v:null;
const coordinate=(v:unknown,min:number,max:number)=>{const n=num(v);return n!==null&&n>=min&&n<=max?n:null;};
const httpsUrl=(v:unknown)=>{if(typeof v!=='string')return null;try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}};
const affiliateUrl=(v:unknown)=>{const s=httpsUrl(v);if(!s)return null;const u=new URL(s);return ['awin1.com','www.awin1.com'].includes(u.hostname)&&((u.searchParams.has('a')&&u.searchParams.has('m'))||(u.searchParams.has('awinaffid')&&u.searchParams.has('awinmid')))?s:null;};
const isoDate=(v:unknown):v is string=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v+'T12:00:00Z').toISOString().slice(0,10)===v;
function validOffer(value:unknown,now:Date):NativeOffer|null{
 if(!value||typeof value!=='object'||Array.isArray(value))return null;
 const x=value as Record<string,unknown>,price=num(x.price),guests=num(x.guests),currency=asText(x.currency,3),unit=asText(x.unit,120),url=affiliateUrl(x.affiliate_url);
 const today=now.toISOString().slice(0,10),checked=typeof x.checked_at==='string'&&/^\d{4}-\d{2}-\d{2}T/.test(x.checked_at)?Date.parse(x.checked_at):NaN;
 if(price===null||price<=0||guests===null||!Number.isInteger(guests)||guests<1||guests>30||!currency||!/^[A-Z]{3}$/.test(currency)||!unit||!url||!isoDate(x.check_in)||!isoDate(x.check_out)||!isoDate(x.booking_until)||x.check_in<today||x.check_out<=x.check_in||x.booking_until<today||x.booking_until>x.check_in||!Number.isFinite(checked)||checked>now.getTime()||now.getTime()-checked>172800000)return null;
 return {price,currency,guests,unit,check_in:x.check_in,check_out:x.check_out,booking_until:x.booking_until,checked_at:x.checked_at as string,affiliate_url:url};
}
export function normalizePartnerInventory(value:unknown,now=new Date()):InventoryEntry[]{
 if(!Array.isArray(value))return [];
 const entries:InventoryEntry[]=[],seen=new Set<number>();
 for(const raw of value.slice(0,20000)){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))continue;
  const r=raw as Record<string,unknown>,provider=partnerRegistry.find(p=>p.key===r.provider&&!p.existing);
  const externalId=num(r.id),url=affiliateUrl(r.affiliate_url),name=asText(r.name),country=asText(r.country,120),confirmedAt=typeof r.checked_at==='string'?Date.parse(r.checked_at):NaN;
  if(!provider||externalId===null||!Number.isInteger(externalId)||externalId<1||externalId>999999999||!url||!name||!country||!europeanCountry(country)||!Number.isFinite(confirmedAt)||confirmedAt>now.getTime()||now.getTime()-confirmedAt>2592000000)continue;
  if(provider.key==='eurocamp'){const u=new URL(url);if((u.searchParams.get('m')||u.searchParams.get('awinmid'))!=='14888')continue;}
  // Explicit reserved negative ID range per provider; do not merge two properties by similar names.
  const id=-(1000000000000+partnerRegistry.findIndex(p=>p.key===provider.key)*1000000000+externalId);
  if(seen.has(id))continue;seen.add(id);
  const facts:Record<string,boolean|null>={};
  if(r.features&&typeof r.features==='object'&&!Array.isArray(r.features))for(const [key,val] of Object.entries(r.features))if(knownFeatures.has(key)&&typeof val==='boolean')facts[key]=val;
  const listing:SearchResult={id,name,country,city:asText(r.city,120),region:asText(r.region,120),description:asText(r.description,3000),accommodation_type:'campsite',provider_name:provider.name,affiliate_url:url,image_url:httpsUrl(r.image_url),latitude:coordinate(r.latitude,-85,85),longitude:coordinate(r.longitude,-180,180),feature_states:facts,features:Object.keys(facts).filter(k=>facts[k]===true),property_key:asText(r.property_key,120),partner_updated_at:r.checked_at as string};
  let offer=validOffer(r.offer,now);if(offer&&provider.key==='eurocamp'){const u=new URL(offer.affiliate_url);if((u.searchParams.get('m')||u.searchParams.get('awinmid'))!=='14888')offer=null;}
  entries.push({listing,offer,partner:provider.key});
 }
 return entries;
}
export function readPartnerInventory(now=new Date()){return normalizePartnerInventory(rows,now);}
export function verifiedOffers(now=new Date()):VerifiedOffer[]{return readPartnerInventory(now).flatMap(({listing,offer})=>offer?[{...offer,listing}]:[]).sort((a,b)=>a.check_in.localeCompare(b.check_in)||a.price-b.price);}
