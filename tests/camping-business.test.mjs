import test from 'node:test';
import assert from 'node:assert/strict';
import { attributedAffiliateUrl } from '../app/lib/affiliate-attribution.ts';
import { readPoint, project, unproject, fitView, tilesFor } from '../app/lib/camping-map-geometry.ts';
import { parsePartnerCsv, reportSummary, readCommission } from '../app/lib/partner-report.ts';
import { campingThemes, applyThemeFilters } from '../app/lib/camping-themes.ts';

test('Awin attribution preserves affiliate IDs and distinguishes preview from live',()=>{
 const original='https://www.awin1.com/pclick.php?p=123&a=456&m=789';
 const preview=new URL(attributedAffiliateUrl(original,'mobile_list',true));assert.equal(preview.searchParams.get('a'),'456');assert.equal(preview.searchParams.get('m'),'789');assert.equal(preview.searchParams.get('p'),'123');assert.equal(preview.searchParams.get('clickref'),'ludigo_test_mobile_list');
 const live=new URL(attributedAffiliateUrl(original+'&clickref=existing','place_detail',false));assert.equal(live.searchParams.get('clickref'),'existing');assert.equal(live.searchParams.get('clickref2'),'ludigo_live_place_detail');
 assert.equal(attributedAffiliateUrl('https://example.com/place','map',true),'https://example.com/place');assert.equal(attributedAffiliateUrl('javascript:alert(1)','map',false),null);
});
test('Map coordinates accept western longitude, reject missing and invalid points, and round-trip',()=>{
 const point=readPoint({latitude:'38.72',longitude:'-9.14'});assert.deepEqual(point,{latitude:38.72,longitude:-9.14});
 assert.equal(readPoint({latitude:'',longitude:'10'}),null);assert.equal(readPoint({latitude:92,longitude:10}),null);assert.equal(readPoint({latitude:0,longitude:0}),null);
 const pixel=project(point,8),inverse=unproject(pixel,8);assert.ok(Math.abs(inverse.longitude-point.longitude)<1e-8);assert.ok(Math.abs(inverse.latitude-point.latitude)<1e-8);
 const fit=fitView([point,{latitude:52.5,longitude:13.4}],800,400),tiles=tilesFor(fit,800,400).tiles;assert.ok(fit.zoom>=2&&fit.zoom<=12);assert.ok(tiles.length>0&&tiles.length<35);assert.ok(tiles.every(t=>t.x>=0&&t.y>=0&&t.x<2**fit.zoom&&t.y<2**fit.zoom));
});
test('CSV reporting excludes tests and unconfirmed transactions, retains currencies separately',()=>{
 const data=parsePartnerCsv('status;commission;currency;clickref\r\napproved;"12,50";EUR;ludigo_live_camping_list\r\npending;10;EUR;ludigo_live_camping_list\r\napproved;45;EUR;ludigo_test_camping_list\r\napproved;3.25;USD;ludigo_live_mobile_list\r\ndeclined;4;EUR;ludigo_live_camping_list');
 const report=reportSummary(data,{status:0,commission:1,currency:2,reference:3,manualFiltered:false});assert.equal(report.counts.approved,2);assert.equal(report.counts.pending,1);assert.equal(report.counts.declined,1);assert.equal(report.counts.excluded,1);assert.deepEqual(report.totals,{EUR:12.5,USD:3.25});
 assert.equal(readCommission('1.234,56 €'),1234.56);assert.equal(readCommission('bad'),null);
 assert.equal(reportSummary(data,{status:0,commission:1,currency:2,reference:-1,manualFiltered:false}).ready,false);
});
test('Thematic search requires confirmed amenities and preserves explicit exclusions',()=>{
 assert.equal(campingThemes.length,4);const family=campingThemes.find(t=>t.slug==='familiencamping');const params=applyThemeFilters(new URLSearchParams('type=campsite&exclude_feature=pool'),family);assert.equal(params.get('must_feature'),'family_friendly');assert.ok(params.getAll('preferred_feature').includes('playground'));assert.ok(!params.getAll('preferred_feature').includes('pool'));
});
