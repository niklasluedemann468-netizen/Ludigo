import 'server-only';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {parse} from 'csv-parse/sync';
import {europeanCountry} from './search/camping-scope';
type Row=Record<string,unknown>;
let cached:Row[]|undefined;
const value=(s:unknown)=>typeof s==='string'&&s.trim()?s.trim():null;
// Repository-owned Camping.info snapshot. Preview only, no production credentials,
// no DB writes, and no inferred amenities or availability claims.
export function readCampingPreviewFeed():Row[]{
 if(process.env.VERCEL_ENV==='production')return [];
 if(cached)return cached;
 const csv=gunzipSync(readFileSync(join(process.cwd(),'app/scripts/44063-83063-de_DE-CIV2_Campsites_with_availabilities_DE.csv.gz'))).toString('utf8');
 const records=parse(csv,{columns:true,skip_empty_lines:true,bom:true}) as Record<string,string>[];
 cached=records.flatMap(row=>{
   const id=Number(row.aw_product_id), name=value(row.product_name), affiliate=value(row.aw_deep_link);
   const address=(row['Travel:hotel_address']||'').split(',').map(part=>part.trim()).filter(Boolean);
   const country=value(row['Travel:destination_country'])||address.at(-1)||null;
   if(!Number.isSafeInteger(id)||!name||!affiliate||!europeanCountry(country)||row.merchant_category!=='campsite')return [];
   const description=value(row.description);
   const regionText=description?.match(/ in der Region (.+?) in ([^,]+)$/u);
   const region=value(row['Travel:destination_region'])||(regionText&&regionText[2]===country?value(regionText[1]):null);
   const city=value(row['Travel:destination_city'])||(address.length>=3?value(address.at(-2)?.replace(/^(?:[A-Z]{1,3}[- ]?)?\d{3,6}(?:\s+[A-Z]{2}(?=\s))?\s+/,'')):null);
   return [{id,name,affiliate_url:affiliate,website_url:value(row.merchant_deep_link),image_url:value(row.merchant_image_url)||value(row.aw_image_url),description,country,region,city,latitude:value(row['Travel:latitude']),longitude:value(row['Travel:longitude']),price:value(row.search_price),currency:value(row.currency),rating:value(row.rating)||value(row.average_rating),review_count:value(row.reviews)}];
 });
 return cached;
}
