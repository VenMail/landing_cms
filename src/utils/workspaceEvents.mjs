export const WORKSPACE_ORIGIN = 'https://m.venmail.io';
export const WORKSPACE_ACTIONS = new Set([
  'ready', 'message_opened', 'message_search', 'code_revealed', 'reply_suggested',
  'message_saved', 'snippet_saved', 'campaign_draft', 'campaign_reviewed',
  'campaign_saved', 'contact_list_created', 'assistant_requested', 'signup_clicked',
  'language_changed', 'signing_requested', 'agent_access_requested', 'followup_requested', 'workspace_exit_requested',
]);

// The embed is untrusted input: accept only the known frame, origin, and an
// exact allowlisted event. Do not forward arbitrary message properties.
export function workspaceEvent(event, frameWindow, expectedOrigin = WORKSPACE_ORIGIN) {
  if (!frameWindow || event.source !== frameWindow || event.origin !== expectedOrigin) return null;
  const data = event.data;
  if (!data || typeof data !== 'object' || data.type !== 'venmail.workspace.event' || !WORKSPACE_ACTIONS.has(data.action)) return null;
  return data.action;
}
