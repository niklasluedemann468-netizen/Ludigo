// Only coarse placement references (no user ID, destination text, email or IP).
export const placementKeys=['camping_list','mobile_list','theme_list','destination_list','place_detail','map','offers','surprise','other'] as const;
export type AffiliatePlacement=typeof placementKeys[number];
export function attributedAffiliateUrl(value:unknown,placement:AffiliatePlacement,preview:boolean):string|null{
 if(typeof value!=='string')return null;
 try{const u=new URL(value);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)return null;
 if(u.protocol==='https:'&&['www.awin1.com','awin1.com'].includes(u.hostname)&&placementKeys.includes(placement)){
 const ref='ludigo_'+(preview?'test':'live')+'_'+placement;
 if(!u.searchParams.has('clickref'))u.searchParams.set('clickref',ref);
 else if(!u.searchParams.has('clickref2'))u.searchParams.set('clickref2',ref);
 }
 return u.href;
 }catch{return null;}
}
