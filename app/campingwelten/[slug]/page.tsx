import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import SearchBox from '../../SearchBox';
import {campingThemes,campingThemeBySlug} from '../../lib/camping-themes';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return campingThemes.map(theme=>({slug:theme.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const theme=campingThemeBySlug((await params).slug);return {title:theme?theme.title+' in Europa | LÜDIGO':'Campingwelten | LÜDIGO',description:theme?.description};}
export default async function Page({params}:Props){const theme=campingThemeBySlug((await params).slug);if(!theme)notFound();return <SearchBox key={theme.slug} page="theme" theme={theme} initialQuery="Camping"/>;}
