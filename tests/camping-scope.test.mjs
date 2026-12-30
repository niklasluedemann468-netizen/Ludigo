import test from 'node:test';
import assert from 'node:assert/strict';
import {campingListing,europeanCountry,scopeCampingParams,mobileHomeRequested,nonCampingRequested} from '../app/lib/search/camping-scope.ts';
test('only European campsite inventory',()=>{
  assert.equal(campingListing({country:'Italien',accommodation_type:'campsite'}),true);
  assert.equal(campingListing({country:'Italien',accommodation_type:'hotel'}),false);
  assert.equal(campingListing({country:'USA',accommodation_type:'campsite'}),false);
  assert.equal(campingListing({accommodation_type:'campsite'}),false);
  assert.equal(europeanCountry('Österreich'),true);
});
test('direct API requests cannot select hotels or conflicting types',()=>{
  assert.equal(scopeCampingParams(new URLSearchParams()).get('type'),'campsite');
  assert.throws(()=>scopeCampingParams(new URLSearchParams('type=hotel')));
  assert.throws(()=>scopeCampingParams(new URLSearchParams('type=campsite&type=hotel')));
  assert.throws(()=>scopeCampingParams(new URLSearchParams('country=USA')));
});
test('mobile-home choice is a strict, explicit feature',()=>{
  const params=scopeCampingParams(new URLSearchParams('country=Kroatien'),'mobile_home');
  assert.deepEqual(params.getAll('must_feature'),['camping_mobile_home']);
  assert.equal(params.get('country'),'Kroatien');
  assert.equal(mobileHomeRequested('Mobilheime in Kroatien'),true);
  assert.equal(mobileHomeRequested('Camping ohne Mobilheime'),false);
  assert.equal(scopeCampingParams(new URLSearchParams(),'all','Mobile Homes in Italien').get('must_feature'),'camping_mobile_home');
});
test('standalone non-camping requests are not silently changed',()=>{
  assert.equal(nonCampingRequested('Hotel in Berlin'),true);
  assert.equal(nonCampingRequested('Ferienwohnung in Spanien'),true);
  assert.equal(nonCampingRequested('Camping statt Hotel in Deutschland'),false);
  assert.equal(nonCampingRequested('Mobilheim in Kroatien'),false);
});
