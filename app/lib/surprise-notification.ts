import 'server-only';
import nodemailer from 'nodemailer';
import { buildSurpriseEmail, surpriseInbox, type SurpriseNotification,type CampingResearchIdea } from './surprise-email';
import {getCampingSupabase} from './camping-supabase';
import {europeanCountry} from './search/camping-scope';

export async function sendSurpriseNotification(requestId: string, data: SurpriseNotification): Promise<'accepted' | 'not_configured' | 'failed'> {
  const password = process.env.SURPRISE_SMTP_PASSWORD;
  const user = process.env.SURPRISE_SMTP_USER?.trim() || surpriseInbox;
  const port = Number(process.env.SURPRISE_SMTP_PORT || '465');
  if (!password || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user) || ![465, 587].includes(port)) {
    console.error('Surprise notification: SMTP configuration missing or invalid; request remains saved.');
    return 'not_configured';
  }
  const transport = nodemailer.createTransport({
    host: 'smtp.ionos.de', port, secure: port === 465, requireTLS: true,
    auth: { user, pass: password }, tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    logger: false, debug: false, disableFileAccess: true, disableUrlAccess: true,
  });
  try {
    let ideas:CampingResearchIdea[]=[];
    try{
      const client=getCampingSupabase();
      const {data:rows,error}=await client.from('camping_info_campsites').select('name,city,region,country,affiliate_url').order('id',{ascending:true}).limit(1000);
      if(!error&&rows){
        const valid=(rows as CampingResearchIdea[]).filter(row=>europeanCountry(row.country)&&typeof row.name==='string'&&typeof row.affiliate_url==='string'&&/^https?:\/\//i.test(row.affiliate_url));
        const theme=data.selectedIdea==='meer'?/meer|küste|adria|ostsee|nordsee|strand|atlantik/i:data.selectedIdea==='natur'||data.selectedIdea==='aktiv'?/see|wald|berg|alpen|heide|harz|natur/i:null;
        const preferred=theme?valid.filter(row=>theme.test([row.name,row.region].join(' '))):valid;
        const pool=preferred.length?preferred:valid;
        ideas=[...pool].sort(()=>Math.random()-.5).slice(0,5);
      }
    }catch{console.error('Camping Surprise candidate lookup unavailable; sending enquiry without candidates.');}
    const message = buildSurpriseEmail(requestId, data,ideas);
    const result = await transport.sendMail({ ...message, from: { name: 'LÜDIGO Surprise', address: user } });
    if (!result.accepted?.some(address => String(address).toLowerCase() === surpriseInbox)) throw new Error('Recipient not accepted');
    return 'accepted';
  } catch {
    // Never log the SMTP error object: it can contain credentials or customer data.
    console.error('Surprise notification: delivery attempt failed; request remains saved.');
    return 'failed';
  } finally { transport.close(); }
}
