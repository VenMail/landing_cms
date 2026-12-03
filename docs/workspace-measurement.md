# Workspace measurement

The homepage uses its existing GA4 property. The embedded workspace sends only
allowlisted action names to its parent; the parent checks both the frame and
origin and sends the named events below. Message bodies, recipient addresses,
search terms, assistant prompts, uploaded files, feedback text and email
addresses are not sent with these events.

| Event | Meaning | Event parameters |
| --- | --- | --- |
| `workspace_launch` | The visitor opened the full-screen workspace. | None |
| `workspace_closed` | The visitor closed the workspace. | None |
| `workspace_opened` | The embedded workspace initialized. | None |
| `workspace_action` | A supported workspace action occurred. | `action` |
| `workspace_feedback_prompt` | The feedback dialog opened. | `trigger`: `workspace`, `manual`, `exit_intent`, or `overlay_exit` |
| `workspace_feedback_choice` | A visitor selected a reason. | `choice`: `interested_later`, `looking_elsewhere`, or `speak_to_us` |
| `workspace_feedback_closed` | The dialog closed. | `stage`: `before_choice` or `after_choice` |
| `workspace_followup_submitted` | A follow-up request was saved. | `choice` |

Register `action`, `trigger`, `choice` and `stage` as event-scoped custom
dimensions in GA4 to use them in reports. Compare opens, action counts, prompt
views and choices in an exploration; `signup_clicked` is an action, not a
completed signup. A saved follow-up request is available to super admins at
the workspace follow-ups page; it does not send an email automatically.

The action values are `message_opened`, `message_search`, `code_revealed`,
`reply_suggested`, `message_saved`, `snippet_saved`, `campaign_draft`,
`campaign_reviewed`, `campaign_saved`, `contact_list_created`,
`assistant_requested`, `signing_requested`, `agent_access_requested`,
`signup_clicked`, `language_changed` and
`followup_requested`. Request events
for signing and agent access indicate interest, not completion. Campaign and
message saves are confined to the workspace.

This measures the embedded workspace only. A direct visit to the workspace does not
report these events, and analytics blockers or a missing GA4 script can prevent
measurement. Exit intent is best effort: desktop uses a pointer leaving the top
of the page; visitors who interacted with the workspace can also be prompted
when they close the overlay. Visitors can request follow-up from the workspace.
