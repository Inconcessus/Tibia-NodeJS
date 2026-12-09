import { Modal } from "./modal.js";

const TextModal = function(id) {

  /*
   * Class TextModal
   * Modal that shows a single block of text to the player
   */

  Modal.call(this, id);

}

TextModal.prototype = Object.create(Modal.prototype);
TextModal.prototype.constructor = TextModal;

TextModal.prototype.handleOpen = function(text) {

  /*
   * TextModal.handleOpen
   * Callback fired when the modal is opened that writes the text to the DOM
   */

  this.getElement("#serve-feedback").textContent = text;

}

export { TextModal };
