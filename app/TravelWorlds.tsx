import Link from 'next/link';
import { Icon } from './components/LudigoChrome';
import { destinations } from './lib/camping-pages';
export default function TravelWorlds({all=false}:{all?:boolean}){
 return <section className="worlds-section" id="reisewelten"><div className="wrap"><div className="section-heading"><div><h2>{all?<>Camping in <em>27 Reiseländern.</em></>:<>Entdecke <em>Europa.</em></>}</h2><p>{all?'Diese Länder sind im vorhandenen Camping.info-Partnerkatalog vertreten.':'Finde deine nächste Region – vom Mittelmeer bis nach Skandinavien.'}</p></div>{!all&&<Link className="text-link" href="/reiseziele">Alle Reiseziele <Icon name="arrow"/></Link>}</div><div className="worlds-grid camping-destination-grid">{(all?destinations:destinations.slice(0,6)).map(({slug,country,description,icon})=><Link key={slug} href={'/reiseziele/'+slug} className="world camping-destination"><span className="world-top"><Icon name={icon}/></span><h3>{country}</h3><p>{description}</p><span className="world-link">Campingplätze entdecken <Icon name="arrow"/></span></Link>)}</div></div></section>;
}
