import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import CampsiteDetail from '../../components/CampsiteDetail';
import {SiteHeader,SiteFooter,IconSprite} from '../../components/LudigoChrome';
export const metadata:Metadata={title:'Campingplatz entdecken | LÜDIGO',description:'Lage, Daten und Partnerangebot eines Campingplatzes.'};
export const dynamic='force-dynamic';
export default async function Page({params}:{params:Promise<{id:string}>}){const raw=(await params).id,id=Number(raw);if(!/^-?\d+$/.test(raw)||!Number.isSafeInteger(id)||id===0)notFound();return <div className="ludigo-site"><SiteHeader current="camping"/><CampsiteDetail id={id}/><SiteFooter/><IconSprite/></div>}
