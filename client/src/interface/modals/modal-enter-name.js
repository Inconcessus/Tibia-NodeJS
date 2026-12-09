import { Modal } from "./modal.js";

const EnterNameModal = function(element) {

  /*
   * Class EnterNameModal
   * Modal that prompts for a name. open() resolves with the entered name.
   */

  // Inherit from modal
  Modal.call(this, element);

  this.acceptLettersOnly("#enter-name");

}

EnterNameModal.prototype = Object.create(Modal.prototype);
EnterNameModal.prototype.constructor = EnterNameModal;

EnterNameModal.prototype.handleOpen = function() {

  /*
   * EnterNameModal.handleOpen
   * Focuses the input when the modal opens
   */

  setTimeout(() => this.getElement("#enter-name").focus());

}

EnterNameModal.prototype.handleConfirm = function() {

  /*
   * EnterNameModal.handleConfirm
   * Resolves open() with the entered name; an empty value keeps the modal open
   */

  let name = this.getElement("#enter-name").value.trim();

  return name === "" ? null : name;

}

export { EnterNameModal };
