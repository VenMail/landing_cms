/** The preview has one interactive element, its close button. */
export function keepPreviewFocus(event, closeButton) {
  if (event.key !== 'Tab' || !closeButton) return;
  event.preventDefault();
  closeButton.focus();
}
