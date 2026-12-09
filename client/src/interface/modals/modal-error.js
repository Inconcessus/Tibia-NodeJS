import { Modal } from "./modal.js";

const ErrorModal = function(id) {

  /*
   * Class ErrorModal
   * Modal that surfaces an uncaught client error to the player
   */

  Modal.call(this, id);

  // The preformatted block that holds the error text
  this.messageElement = this.getElement("#error-message");

}

ErrorModal.prototype = Object.create(Modal.prototype);
ErrorModal.prototype.constructor = ErrorModal;

ErrorModal.prototype.handleOpen = function(message) {

  /*
   * ErrorModal.handleOpen
   * Callback fired when the modal is opened that writes the error to the DOM
   */

  this.setMessage(message);

}

ErrorModal.prototype.setMessage = function(message) {

  /*
   * ErrorModal.setMessage
   * Writes the error text into the modal body
   */

  this.messageElement.textContent = message;

}

export { ErrorModal };
