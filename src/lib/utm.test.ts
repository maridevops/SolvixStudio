import test from 'node:test';
import assert from 'node:assert/strict';
import { deriveLeadSource, extractUtmAttribution } from './utm';

test('extractUtmAttribution parses standard UTM parameters cleanly', () => {
  const result = extractUtmAttribution(
    '?utm_source=instagram&utm_medium=bio&utm_campaign=launch_2026&utm_content=reel1&utm_term=web_design',
    'https://www.instagram.com/solvix',
    '/#pricing'
  );
  assert.equal(result.utm_source, 'instagram');
  assert.equal(result.utm_medium, 'bio');
  assert.equal(result.utm_campaign, 'launch_2026');
  assert.equal(result.utm_content, 'reel1');
  assert.equal(result.utm_term, 'web_design');
  assert.equal(result.landingPath, '/#pricing');
});

test('deriveLeadSource prioritizes UTM source, then referrer host, then Direct Website', () => {
  assert.equal(
    deriveLeadSource({ utm_source: 'google', utm_medium: 'organic' }),
    'google / organic'
  );
  assert.equal(
    deriveLeadSource({ utm_source: 'linkedin', utm_medium: '' }),
    'linkedin'
  );
  assert.equal(
    deriveLeadSource({ referrer: 'https://www.google.com/search?q=solvix' }),
    'Referral (google.com)'
  );
  assert.equal(deriveLeadSource({}), 'Direct Website');
});
