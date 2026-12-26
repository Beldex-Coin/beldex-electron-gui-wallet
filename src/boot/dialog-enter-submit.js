// Pressing Enter inside any popup triggers that popup's submit button.
//
// Every dialog in the app (q-dialog templates and Dialog.create components)
// lays its buttons out in `.beldex-dialog__actions` with the primary action
// last (Send, Unlock, Confirm..., or Close for info-only popups), so one
// document-level listener covers them all, including future dialogs that
// follow the same markup.
//
// - keydown, not keyup: when Enter on a page opens a dialog, that same
//   key's keyup would otherwise land inside the new dialog and submit it.
// - Auto-repeat is ignored so holding Enter can't confirm a follow-up dialog.
// - Focused buttons, links, options and textareas keep their native Enter
//   behaviour. Quasar components that handle Enter themselves (QBtn,
//   QCheckbox, QSelect...) call preventDefault, which is respected here.
// - A disabled or loading q-btn doesn't react to the synthetic click.
// - A dialog containing [data-no-enter-submit] opts out: Enter does nothing
//   there, so its primary button needs a click. Used where that button
//   moves funds (confirm transaction, BNS buy/renew/update) or can't be
//   undone (ConfirmDialog with a danger OK: Delete wallet, Delete contact).

const NATIVE_ENTER_TARGETS = [
  "button",
  "a[href]",
  "textarea",
  "select",
  "[contenteditable='true']",
  "[role='button']",
  "[role='checkbox']",
  "[role='radio']",
  "[role='switch']",
  "[role='option']",
  "[role='tab']",
  "input[type='checkbox']",
  "input[type='radio']",
  "input[type='button']",
  "input[type='submit']",
  ".q-item"
].join(",");

const findSubmitButton = dialogElement => {
  const actionGroups = dialogElement.querySelectorAll(
    ".beldex-dialog__actions"
  );
  if (actionGroups.length === 0) {
    return null;
  }
  const actionButtons = actionGroups[actionGroups.length - 1].querySelectorAll(
    ".q-btn"
  );
  const submitButton = actionButtons[actionButtons.length - 1];
  if (
    !submitButton ||
    submitButton.hasAttribute("disabled") ||
    submitButton.getAttribute("aria-disabled") === "true"
  ) {
    return null;
  }
  return submitButton;
};

const onDialogKeydown = keyEvent => {
  if (
    keyEvent.key !== "Enter" ||
    keyEvent.repeat ||
    keyEvent.isComposing ||
    keyEvent.defaultPrevented ||
    keyEvent.shiftKey ||
    keyEvent.ctrlKey ||
    keyEvent.altKey ||
    keyEvent.metaKey
  ) {
    return;
  }

  const target = keyEvent.target;
  if (!(target instanceof Element) || target.matches(NATIVE_ENTER_TARGETS)) {
    return;
  }

  // Each q-dialog is portalled to <body> on its own, so the closest one is
  // the dialog the user is typing in, even when dialogs are nested.
  const dialogElement = target.closest(".q-dialog");
  if (!dialogElement || dialogElement.querySelector("[data-no-enter-submit]")) {
    return;
  }

  const submitButton = findSubmitButton(dialogElement);
  if (!submitButton) {
    return;
  }

  keyEvent.preventDefault();
  submitButton.click();
};

export default () => {
  document.addEventListener("keydown", onDialogKeydown);
};
