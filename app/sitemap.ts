import type {MetadataRoute} from 'next';
import {destinations} from './lib/camping-pages';
import {campingThemes} from './lib/camping-themes';
export default function sitemap():MetadataRoute.Sitemap{if(process.env.VERCEL_ENV!=='production')return [];const root='https://www.ludigo-travel.com';return ['','/campingplaetze','/mobilheime','/reiseziele','/surprise','/angebote','/campingwelten','/camper-mieten','/partner-werden',...destinations.map(d=>'/reiseziele/'+d.slug),...campingThemes.map(t=>'/campingwelten/'+t.slug)].map(path=>({url:root+path}));}
