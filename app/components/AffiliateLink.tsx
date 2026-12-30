'use client';
import type {ReactNode} from 'react';
import {attributedAffiliateUrl,type AffiliatePlacement} from '../lib/affiliate-attribution';
import {usePreview} from './BusinessContext';
export const TEST_CLICKS_KEY='ludigo_test_partner_clicks_v1',TEST_MEASURE_KEY='ludigo_test_measure_on';
export type TestClicks=Record<string,number>;
export function readTestClicks():TestClicks{try{const r:unknown=JSON.parse(sessionStorage.getItem(TEST_CLICKS_KEY)||'{}');if(!r||typeof r!=='object'||Array.isArray(r))return {};return Object.fromEntries(Object.entries(r).filter(([k,v])=>k.length<=120&&typeof v==='number'&&Number.isInteger(v)&&v>=0&&v<=100000));}catch{return {};}}
export default function AffiliateLink({url,affiliate=true,provider,placement,className,label,children}:{url:unknown;affiliate?:boolean;provider?:string|null;placement:AffiliatePlacement;className?:string;label?:string;children:ReactNode}){
 const preview=usePreview(),href=attributedAffiliateUrl(url,placement,preview);
 if(!href)return null;
 function count(){if(!preview||!affiliate)return;try{if(sessionStorage.getItem(TEST_MEASURE_KEY)!=='yes')return;const key=(provider||'Partner').slice(0,60)+' · '+placement;const clicks=readTestClicks();clicks[key]=Math.min(100000,(clicks[key]||0)+1);sessionStorage.setItem(TEST_CLICKS_KEY,JSON.stringify(clicks));}catch{/* optional test counters must never prevent navigation */}}
 return <a className={className} href={href} target="_blank" rel={affiliate?'sponsored noopener noreferrer':'noopener noreferrer'} aria-label={label} onClick={count} onAuxClick={e=>{if(e.button===1)count();}}>{children}</a>
}
