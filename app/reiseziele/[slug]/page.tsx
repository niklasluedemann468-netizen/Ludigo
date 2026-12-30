import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import SearchBox from '../../SearchBox';
import {destinationBySlug,destinations} from '../../lib/camping-pages';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return destinations.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const destination=destinationBySlug((await params).slug);return {title:destination?'Camping in '+destination.country+' | LÜDIGO':'Camping-Reiseziel | LÜDIGO'};}
export default async function Page({params}:Props){const destination=destinationBySlug((await params).slug);if(!destination)notFound();return <SearchBox key={destination.slug} page="destination" destination={destination} initialQuery={'Camping in '+destination.country}/>;}
