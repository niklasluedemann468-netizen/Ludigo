import type {Metadata} from 'next';
import SearchBox from '../SearchBox';
export const metadata:Metadata={title:'Mobilheime in Europa entdecken | LÜDIGO',description:'Campingplätze mit bestätigten Mobilheimen entdecken und Verfügbarkeit beim Partner prüfen.'};
export default function Page(){return <SearchBox page="mobile" initialMode="mobile_home"/>;}
