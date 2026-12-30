export const surpriseInbox='info@ludigo-travel.com';
export type SurpriseNotification={firstName:string;lastName:string;email:string;phone:string|null;departure:string;startDate:string;endDate:string;travelers:number;budget:number|null;preferences:string[];selectedIdea:string;additionalWishes:string|null};
export type CampingResearchIdea={name:string;city:string|null;region:string|null;country:string|null;affiliate_url:string};
export function buildSurpriseEmail(requestId:string,data:SurpriseNotification,ideas:CampingResearchIdea[]=[]){
 const id=String(requestId).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,80);if(!id)throw new Error('Invalid request identifier');
 const lines=['Neue LÜDIGO Camping-Surprise-Anfrage',`Anfragenummer: ${id}`,'','KUNDENANGABEN',`Name: ${data.firstName} ${data.lastName}`,`E-Mail: ${data.email}`,`Telefon: ${data.phone||'Nicht angegeben'}`,`Abfahrtsort: ${data.departure}`,`Reisefenster: ${data.startDate} bis ${data.endDate}`,`Reisende: ${data.travelers}`,`Gesamtbudget: ${data.budget===null?'Offen':data.budget+' EUR'}`,`Vorlieben: ${data.preferences.join(', ')||'Offen'}`,`Themenidee: ${data.selectedIdea}`,data.additionalWishes||'Keine weiteren Wünsche','','INTERNE CAMPING.INFO-RECHERCHEVORSCHLÄGE','Die Vorschläge sind keine bestätigten Matches. Anreise ab Startort, Budget, Stellplatzart/Mobilheim, Ausstattung und Verfügbarkeit müssen geprüft werden. Keine Weitergabe an den Kunden vor Prüfung.'];
 if(!ideas.length)lines.push('Derzeit keine konkreten Vorschläge verfügbar. Campingpartner manuell recherchieren.');
 for(const [i,idea] of ideas.entries())lines.push(`${i+1}. ${idea.name} – ${[idea.city,idea.region,idea.country].filter(Boolean).join(', ')}`,idea.affiliate_url,'');
 lines.push('Die Anfrage ist keine Reisebuchung.');
 return {to:surpriseInbox,subject:`LÜDIGO Camping Surprise – neue Anfrage ${id}`,messageId:`<surprise-${id}@ludigo-travel.com>`,text:lines.join('\n')};
}
