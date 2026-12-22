import test from 'node:test';
import assert from 'node:assert/strict';
import { jobPostingSchema } from '../api/public-opportunities.js';

const base = () => ({provider:'UNICEF',provider_job_id:'596600',title:'Internship - Communication, Nairobi',
  opportunity_type:'Internship',location:'Nairobi, Kenya',work_mode:'On-site',
  deadline_at:new Date(Date.now()+5*864e5).toISOString(),source_url:'https://jobs.unicef.org/x',
  status:'open',verification_level:'exact',status_verified:true,last_verified_at:new Date().toISOString(),
  first_seen_at:'2026-11-20T00:00:00Z',raw_payload:{}});

test('open verified vacancy gets JobPosting with validThrough', () => {
  const j = jobPostingSchema(base());
  assert.equal(j['@type'], 'JobPosting');
  assert.equal(j.employmentType, 'INTERN');
  assert.equal(j.jobLocation.address.addressLocality, 'Nairobi');
  assert.ok(j.validThrough);
});
test('closed, expired, stale or remote vacancies get no JobPosting', () => {
  assert.equal(jobPostingSchema({...base(), status:'closed'}), null);
  assert.equal(jobPostingSchema({...base(), deadline_at:new Date(Date.now()-864e5).toISOString()}), null);
  assert.equal(jobPostingSchema({...base(), last_verified_at:new Date(Date.now()-10*864e5).toISOString()}), null);
  assert.equal(jobPostingSchema({...base(), work_mode:'Remote'}), null);
  assert.equal(jobPostingSchema({...base(), first_seen_at:null}), null);
});
test('single-part location has country only', () => {
  const j = jobPostingSchema({...base(), location:'Sri Lanka'});
  assert.deepEqual(j.jobLocation.address, {'@type':'PostalAddress', addressCountry:'Sri Lanka'});
});
test('blank titles and "Various Locations" get no JobPosting', () => {
  assert.equal(jobPostingSchema({...base(), title:' '}), null);
  assert.equal(jobPostingSchema({...base(), location:'Various Locations'}), null);
});
test('FAO "Country-City" locations are split correctly; hyphenated countries are kept', () => {
  assert.deepEqual(jobPostingSchema({...base(), location:'Italy-Rome'}).jobLocation.address, {'@type':'PostalAddress', addressLocality:'Rome', addressCountry:'Italy'});
  assert.deepEqual(jobPostingSchema({...base(), location:'Timor-Leste'}).jobLocation.address, {'@type':'PostalAddress', addressCountry:'Timor-Leste'});
});
