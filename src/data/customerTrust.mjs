// Production Postal records outgoing submissions before delivery; this is not a delivery count.
export const customerTrust = {
  adoption: { count: 8000, metric: 'email_accounts', verifiedAt: '2026-11-30' },
  outgoing: { count: 4000000, metric: 'outgoing_submissions', verifiedAt: '2026-12-01' },
  brands: [
    { id: 'xend', displayName: 'Xend', asset: '/customer-logos/xend.svg', relationship: 'customer', approved: true },
    { id: 'wicrypt', displayName: 'Wicrypt', asset: '/customer-logos/wicrypt.svg', relationship: 'customer', approved: true },
    { id: 'opportunity-desk', displayName: 'Opportunity Desk', asset: '/customer-logos/opportunity-desk.png', relationship: 'customer', approved: true },
    { id: 'fastforward', displayName: 'Fast Forward', asset: '/customer-logos/fastforward.png', relationship: 'customer', approved: true },
    { id: 'bammby', displayName: 'Bammby', asset: '/customer-logos/bammby.png', relationship: 'customer', approved: true },
    { id: 'lagoslife', displayName: 'Lagos Life', asset: '/customer-logos/vatar.svg', iconWithName: true, relationship: 'customer', approved: true },
    { id: 'cloudspace', displayName: 'CloudSpace Technologies', asset: '/customer-logos/cloudspace.png', relationship: 'customer', approved: true },
    { id: 'zipp-republic', displayName: 'Zipp Republic', asset: '/customer-logos/zipp-republic.png', relationship: 'customer', approved: true },
    { id: 'qrcampaign', displayName: 'QRCampaign', asset: '/customer-logos/qrcampaign.svg', relationship: 'customer', approved: true },
  ],
};

export function approvedCustomerTrust(adoption, brands = []) {
  if (!adoption || !Number.isInteger(adoption.count) || adoption.count < 1
    || !['users', 'email_accounts'].includes(adoption.metric) || !adoption.verifiedAt) return null;
  return {
    adoption,
    brands: brands.filter(brand => brand.approved === true && brand.relationship === 'customer'
      && typeof brand.displayName === 'string' && brand.displayName.trim()
      && typeof brand.id === 'string' && (brand.textOnly === true
        || /^\/customer-logos\/[A-Za-z0-9][A-Za-z0-9_-]*\.(svg|png|webp)$/i.test(brand.asset || ''))),
  };
}
