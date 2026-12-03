export const supportCases = [
  {
    id: 'delivery', subject: 'Confirm the delivery date', status: 'Open', date: 'Nov 28', mine: false,
    message: 'Could you confirm whether the sample shipment will arrive on Tuesday? Our studio closes at 3 PM.',
    summary: 'Jordan needs a delivery confirmation for Tuesday before the studio closes at 3 PM.',
  },
  {
    id: 'invoice', subject: 'Revised invoice for November', status: 'Waiting', date: 'Nov 26', mine: true,
    message: 'Thank you for the revised November invoice. Our finance team will check the amount on Friday.',
    summary: 'Jordan’s finance team will check the revised November invoice on Friday.',
  },
  {
    id: 'receipt', subject: 'September receipt', status: 'Resolved', date: 'Nov 19', mine: true,
    message: 'We received the September receipt. Thank you for sending a copy.',
    summary: 'Jordan confirmed receipt of the September document.',
    rating: { score: 4, ratedAt: '2026-11-20' },
  },
  {
    id: 'address', subject: 'Update the billing address', status: 'Closed', date: 'Nov 5', mine: true,
    message: 'Our new billing address is on the invoice. Thank you for updating it.',
    summary: 'Jordan confirmed the updated billing address on the invoice.',
    rating: { score: 5, ratedAt: '2026-11-06' },
  },
];

export function queueCases(cases, owner) {
  return cases.filter(item => {
    if (item.status !== 'Open' && item.status !== 'Waiting') return false;
    if (owner === 'mine') return item.mine;
    if (owner === 'unclaimed') return !item.mine;
    return true;
  });
}

export function updateCase(cases, id, action) {
  return cases.map(item => {
    if (item.id !== id || (item.status !== 'Open' && item.status !== 'Waiting')) return item;
    if (action === 'claim' && !item.mine) return { ...item, mine: true };
    if (action === 'resolve') return { ...item, status: 'Resolved' };
    return item;
  });
}
