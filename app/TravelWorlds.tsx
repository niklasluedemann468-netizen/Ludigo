'use client';
import { Icon } from './components/LudigoChrome';
const destinations=[
 {country:'Italien',description:'Gardasee, Adria und die Küsten des Südens'},
 {country:'Kroatien',description:'Adriaküste, Inseln und türkisblaues Meer'},
 {country:'Frankreich',description:'Atlantik, Provence und Mittelmeer'},
 {country:'Deutschland',description:'Seen, Berge und Nord- und Ostsee'},
 {country:'Niederlande',description:'Dünen, Küste und naturnahe Plätze'},
 {country:'Spanien',description:'Mittelmeer, Atlantik und sonnige Regionen'},
];
export default function TravelWorlds({onChoose}:{onChoose:(country:string)=>void}){
 return <section className="worlds-section" id="reisewelten"><div className="wrap"><div className="section-heading"><div><h2>Entdecke <em>Europa.</em></h2><p>Wähle ein Land und verfeinere deine Campingwünsche.</p></div></div><div className="worlds-grid camping-destination-grid">{destinations.map(({country,description})=><button type="button" key={country} className="world camping-destination" onClick={()=>onChoose(country)}><span className="world-top"><Icon name="pin"/></span><h3>{country}</h3><p>{description}</p><span className="world-link">Campingplätze entdecken <Icon name="arrow"/></span></button>)}</div></div></section>;
}
