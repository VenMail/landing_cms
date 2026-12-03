import test from 'node:test';
import assert from 'node:assert/strict';
import { approvedCustomerTrust, customerTrust } from '../../src/data/customerTrust.mjs';

test('unverified adoption is not published', () => {
  assert.equal(approvedCustomerTrust(customerTrust.adoption, customerTrust.brands)?.adoption.metric, 'email_accounts');
  assert.deepEqual(customerTrust.brands.map(brand => brand.id), ['xend', 'wicrypt', 'opportunity-desk', 'fastforward', 'bammby', 'lagoslife', 'cloudspace', 'zipp-republic', 'qrcampaign']);
  assert.equal(approvedCustomerTrust(customerTrust.adoption, customerTrust.brands)?.brands.length, 9);
  assert.equal(customerTrust.outgoing.count, 4000000);
  assert.equal(customerTrust.outgoing.metric, 'outgoing_submissions');
  assert.equal(approvedCustomerTrust({ count: 8000, metric: 'users' }, []), null);
  assert.equal(approvedCustomerTrust({ count: 8000, metric: 'companies', verifiedAt: '2026-11-30' }, []), null);
});

test('only approved customers with local static marks are included', () => {
  const adoption = { count: 8000, metric: 'email_accounts', verifiedAt: '2026-11-30' };
  const brand = { id: 'example', displayName: 'Example', asset: '/customer-logos/example.svg', relationship: 'customer', approved: true };
  const result = approvedCustomerTrust(adoption, [brand,
    { ...brand, id: 'partner', relationship: 'partner' },
    { ...brand, id: 'unapproved', approved: false },
    { ...brand, id: 'remote', asset: '//outside.example/example.svg' },
    { ...brand, id: 'traversal', asset: '/customer-logos/../example.svg' },
  ]);
  assert.deepEqual(result.brands, [brand]);
});
