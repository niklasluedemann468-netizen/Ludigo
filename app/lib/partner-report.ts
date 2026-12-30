export type CsvData={headers:string[];rows:string[][]};
export function parsePartnerCsv(text:string):CsvData {
 const source=text.replace(/^\uFEFF/,'');if(source.length>2_500_000)throw new Error('Die Datei ist zu groß. Bitte exportiere einen kleineren Zeitraum.');
 const sample=source.split(/\r?\n/,1)[0]||'';
 const counts=Object.fromEntries([',',';','\t'].map(s=>[s,0])) as Record<string,number>;let quoted=false;
 for(let i=0;i<sample.length;i++){const ch=sample[i];if(ch==='"'){if(quoted&&sample[i+1]==='"'){i++;continue;}quoted=!quoted;}else if(!quoted&&ch in counts)counts[ch]++;}
 const delimiter=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];if(!counts[delimiter])throw new Error('Keine CSV-Spalten erkannt.');
 const records:string[][]=[];let row:string[]=[],field='',inside=false;
 for(let i=0;i<source.length;i++){const ch=source[i];if(ch==='"'){if(inside&&source[i+1]==='"'){field+='"';i++;}else if(inside||field==='')inside=!inside;else field+=ch;}else if(!inside&&ch===delimiter){row.push(field);field='';}else if(!inside&&(ch==='\n'||ch==='\r')){if(ch==='\r'&&source[i+1]==='\n')i++;row.push(field);if(row.some(v=>v.trim()))records.push(row);row=[];field='';if(records.length>20001)throw new Error('Bitte maximal 20.000 Berichtszeilen importieren.');}else field+=ch;}
 if(inside)throw new Error('Die CSV-Datei enthält ein nicht geschlossenes Anführungszeichen.');row.push(field);if(row.some(v=>v.trim()))records.push(row);
 const headers=records.shift()?.map(s=>s.trim())??[];if(headers.length<2||!records.length)throw new Error('Keine Berichtszeilen erkannt.');if(headers.length>100)throw new Error('Zu viele CSV-Spalten.');return{headers,rows:records};
}
export function readCommission(value:string):number|null{
 let s=value.trim().replace(/[\s\u00a0]/g,'').replace(/^(?:EUR|USD|GBP|€|\$|£)|(?:EUR|USD|GBP|€|\$|£)$/gi,'');
 if(!/^[+-]?\d[\d.,]*$/.test(s))return null;
 const comma=s.lastIndexOf(','),dot=s.lastIndexOf('.');
 if(comma>=0&&dot>=0){s=comma>dot?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');}
 else if(/^[+-]?\d{1,3}(?:[.,]\d{3})+$/.test(s))s=s.replace(/[.,]/g,'');
 else if(comma>=0)s=s.replace(',','.');
 if(!/^[+-]?\d+(?:\.\d+)?$/.test(s))return null;const n=Number(s);return Number.isFinite(n)&&Math.abs(n)<=10000000?n:null;
}
export function reportSummary(data:CsvData,selection:{status:number;commission:number;currency:number;reference:number;manualFiltered:boolean}){
 const approved=new Set(['approved','confirmed','validated','accepted','paid','bestätigt','freigegeben','validiert','ausgezahlt']),pending=new Set(['pending','open','offen','ausstehend','in bearbeitung']),declined=new Set(['declined','rejected','cancelled','canceled','abgelehnt','storniert']);
 const counts={included:0,approved:0,pending:0,declined:0,other:0,excluded:0,invalidAmounts:0};const totals:Record<string,number>={};
 if(selection.status<0||selection.commission<0||(selection.reference<0&&!selection.manualFiltered))return{counts,totals,ready:false};
 for(const row of data.rows){
 const ref=selection.reference>=0?(row[selection.reference]||'').trim().toLowerCase():'';
 if(selection.reference>=0&&!ref.startsWith('ludigo_live_')){counts.excluded++;continue;}counts.included++;
 const status=(row[selection.status]||'').trim().toLowerCase();
 if(pending.has(status)){counts.pending++;continue;}if(declined.has(status)){counts.declined++;continue;}if(!approved.has(status)){counts.other++;continue;}counts.approved++;
 const value=readCommission(row[selection.commission]||'');if(value===null){counts.invalidAmounts++;continue;}
 const symbol=selection.currency>=0?(row[selection.currency]||'').trim().toUpperCase():'';
 const currency=/^[A-Z]{3}$/.test(symbol)?symbol:'Währung ungeklärt';totals[currency]=(totals[currency]||0)+value;
 }
 return{counts,totals,ready:true};
}
