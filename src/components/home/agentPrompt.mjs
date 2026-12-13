export const AGENT_SIGNUP_PROMPT = 'Create a free Venmail email account for my agent. Follow the Assistant Mail signup instructions at https://venmail.io/llms.txt — ask me for my email address and the six-digit code emailed to me, verify it, then remind me to follow the emailed link to pick the mailbox name and password and accept the terms.';

export async function copyAgentSignupPrompt() {
  try {
    await navigator.clipboard.writeText(AGENT_SIGNUP_PROMPT);
    return true;
  } catch {
    const fallback = document.createElement('textarea');
    fallback.value = AGENT_SIGNUP_PROMPT;
    fallback.style.position = 'fixed';
    fallback.style.opacity = '0';
    document.body.appendChild(fallback);
    fallback.select();
    const copied = document.execCommand('copy');
    fallback.remove();
    return copied;
  }
}
