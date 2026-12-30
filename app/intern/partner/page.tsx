import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {SiteHeader,SiteFooter,IconSprite} from '../../components/LudigoChrome';
import PartnerDashboard from '../../components/PartnerDashboard';
import {readCampingPreviewFeed} from '../../lib/camping-preview-feed';
import {readPartnerInventory,verifiedOffers} from '../../lib/partner-inventory';
export const metadata:Metadata={title:'Interner Partnerbereich | LÜDIGO',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default function Page(){if(process.env.VERCEL_ENV==='production')notFound();let count=0;try{count=readCampingPreviewFeed().length;}catch{}const counts:Record<string,number>={camping_info:count};for(const item of readPartnerInventory())counts[item.partner]=(counts[item.partner]||0)+1;return <div className="ludigo-site"><SiteHeader/><PartnerDashboard inventoryCounts={counts} offerCount={verifiedOffers().length}/><SiteFooter/><IconSprite/></div>}
