import type {Metadata} from 'next';
import SearchBox from '../SearchBox';
export const metadata:Metadata={title:'Campingplätze in Europa entdecken | LÜDIGO',description:'Campingplätze für Zelt, Wohnmobil und Wohnwagen entdecken und beim Partner prüfen.'};
export default function Page(){return <SearchBox page="camping"/>;}
