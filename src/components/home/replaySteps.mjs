export const workflowSteps = [
  { id: 'incoming', title: 'New mail' },
  { id: 'reply', title: 'Draft a reply' },
  { id: 'leads', title: 'Find leads' },
  { id: 'follow-up', title: 'Follow up' },
];

export function workflowStepAt(index) {
  const value = Number.isFinite(index) ? Math.trunc(index) : 0;
  return workflowSteps[Math.max(0, Math.min(workflowSteps.length - 1, value))];
}

// Each transition is local to the illustration; it never contacts a mail service.
export function replayNext({ index, phase }) {
  if (index === 0) return { index: 1, phase: 'draft' };
  if (index === 2) return { index: 3, phase: 'draft' };
  if (index === 1 || index === 3) {
    if (phase === 'draft') return { index, phase: 'compose' };
    if (phase === 'compose') return { index, phase: 'sending' };
    if (phase === 'sending') return { index, phase: 'sent' };
    return { index: index === 1 ? 2 : 0, phase: 'draft' };
  }
  return { index: 0, phase: 'draft' };
}
