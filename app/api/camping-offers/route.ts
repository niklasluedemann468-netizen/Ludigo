import {verifiedOffers} from '../../lib/partner-inventory';
export const dynamic='force-dynamic';
export function GET(){return Response.json({offers:verifiedOffers(),note:'Nur bestätigte, zeitlich begrenzte Angebotsdaten aus autorisierten Partnerfeeds. Aktuellen Endpreis beim Anbieter prüfen.'},{headers:{'Cache-Control':'no-store'}});}
