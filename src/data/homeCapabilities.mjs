/** Public availability reflects known boundaries; a plan or setup may still be required. */
export const homeCapabilities = [
  { title: 'Business email', description: 'Custom-domain mailboxes, folders, contacts and spam controls.', href: '/product/mail', action: 'Explore email', availability: 'Available', condition: 'Domain verification and paid activation required' },
  { title: 'AI & automation', description: 'Drafts, summaries, follow-ups and permission-scoped agent access.', href: '/ai-inbox-agents', action: 'Explore AI agents', availability: 'Limited preview', condition: 'AI overview; agent setup and permissions apply' },
  { title: 'Team collaboration', description: 'Shared inbox, calendar, appointments and meetings.', href: '/#team-inbox', action: 'Explore team inbox', availability: 'Limited preview', condition: 'Shared inbox access may be limited' },
  { title: 'Sales & marketing', description: 'Campaigns, prospect discovery and follow-up tools.', href: '/solutions/marketing', action: 'Explore campaigns', availability: 'Available', condition: 'Sending limits and permissions apply' },
  { title: 'Office & documents', description: 'Documents, spreadsheets, forms and electronic signatures.', href: 'https://venia.cloud', action: 'Explore Venia Cloud', availability: 'Available', condition: 'Venia Cloud and payment setup may be required' },
  { title: 'Administration & platform', description: 'Manage domains, mailboxes, billing and integrations.', href: '/developers', action: 'Explore developer tools', availability: 'Available', condition: 'Account permissions apply' },
];
