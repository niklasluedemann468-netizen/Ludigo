import type {MetadataRoute} from 'next';
export default function robots():MetadataRoute.Robots{if(process.env.VERCEL_ENV!=='production')return{rules:{userAgent:'*',disallow:'/'}};return{rules:{userAgent:'*',allow:'/',disallow:['/intern/','/api/']},sitemap:'https://www.ludigo-travel.com/sitemap.xml'};}
