/** jsdom does not implement modal dialogs. Real focus and Escape behavior is covered by the Playwright tests. */
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
};
