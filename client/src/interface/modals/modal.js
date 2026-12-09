const Modal = function(id) {

  /*
   * Class Modal
   * Container for a modal window that pops up in the middle of the screen
   */

  // Reference the DOM element itself
  this.element = document.getElementById(id);

  // Fail fast with a clear error instead of a cryptic null dereference below
  if(this.element === null) {
    throw new Error(`Cannot create modal: no DOM element with id "${id}".`);
  }

  // Add an action for each button
  for(let element of this.element.querySelectorAll("button[action]")) {
    element.addEventListener("click", this.handleButtonClick.bind(this));
  }

}

// Class may overwrite these defaults. handleConfirm returns whether the modal
// should close (true = close); the no-op lifecycle hooks are plain no-ops.
Modal.prototype.handleConfirm = function() {

  /*
   * Modal.handleConfirm
   * Default confirm handler that accepts the submission
   */

  return true;
};
Modal.prototype.handleOpen = Function.prototype;
Modal.prototype.handleRender = Function.prototype;
Modal.prototype.handleClose = Function.prototype;

Modal.prototype.show = function() {

  /*
   * Modal.show
   * Shows the modal and sets its position to the middle of the game screen
   */

  this.element.style.left = null;
  this.element.style.top = null;
  this.element.style.display = "block";

}

Modal.prototype.acceptLettersOnly = function(selector) {

  /*
   * Modal.acceptLettersOnly
   * Lets a name input take only letters and spaces, as character names allow
   */

  this.getElement(selector).addEventListener("keypress", this.handleLetterKeyPress);

}

Modal.prototype.handleLetterKeyPress = function(event) {

  /*
   * Modal.handleLetterKeyPress
   * Swallows any key press that is not a letter or a space
   */

  if(!/^[\p{L} ]$/u.test(event.key)) {
    event.preventDefault();
  }

}

Modal.prototype.getElement = function(selector) {

  /*
   * Modal.getElement
   * Returns an element looked up within the DOM subtree of this modal only
   */

  return this.element.querySelector(selector);

}

Modal.prototype.setFieldValidity = function(element, isValid) {

  /*
   * Modal.setFieldValidity
   * Marks the field that owns an input valid or invalid and returns the validity
   */

  element.closest(".modal-field").classList.toggle("invalid", !isValid);

  return isValid;

}

Modal.prototype.handleFieldInput = function(event) {

  /*
   * Modal.handleFieldInput
   * Callback fired when a marked field is edited, because errors are only ever raised by a submission
   */

  this.setFieldValidity(event.target, true);

}

Modal.prototype.setTitle = function(title) {

  /*
   * Modal.setTitle
   * Updates the title of the modal window
   */

  this.getElement(".modal-header .title").textContent = title.capitalize();

}

Modal.prototype.handleCancel = function() {

  /*
   * Modal.handleCancel
   * Default cancel handler that dismisses the modal
   */

  return true;

}

Modal.prototype.handleButtonClick = function(event) {

  /*
   * Modal.handleButtonClick
   * Callback fired when an action button is clicked: confirm resolves the open() promise and cancel dismisses the modal
   */

  let manager = gameClient.interface.modalManager;

  switch(event.target.getAttribute("action")) {

    case "cancel": {
      if(this.handleCancel()) {
        manager.closeCurrentModal();
      }
      return;
    }

    case "confirm": {
      let result = this.handleConfirm();
      if(result) {
        manager.closeCurrentModal(result);
      }
      return;
    }

  }

}

export { Modal };
