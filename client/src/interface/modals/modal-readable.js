import { Modal } from "./modal.js";
import { WriteReadablePacket } from "../../network/protocol.js";

const ReadableModal = function(id) {

  /*
   * Class ReadableModal
   * Modal that shows the contents of a readable and allows writing to it
   */

  Modal.call(this, id);

  this.getElement("#book-text-area").addEventListener("input", this.handleInput);

}

ReadableModal.prototype = Object.create(Modal.prototype);
ReadableModal.prototype.constructor = ReadableModal;

ReadableModal.prototype.handleInput = function(a) {

  /*
   * ReadableModal.handleInput
   * Callback fired when the text area is edited that updates the character counter
   */

  document.getElementById("book-text-length").textContent = `${this.value.length}/${this.maxLength}`;

}

ReadableModal.prototype.handleOpen = function(packet) {

  /*
   * ReadableModal.handleOpen
   * Callback fired when a readable packet is received
   */

  this.writeable = packet.writeable;

  // Set content and make it writeable or not
  this.getElement("#book-text-info").textContent = this.getWrittenText(packet);
  this.getElement("#book-text-area").value = packet.content;
  this.getElement("#book-text-area").maxLength = packet.maxLength;
  this.getElement("#book-text-area").disabled = !packet.writeable;
  
  this.setTitle(packet.name.capitalizeWords());

  if(packet.writeable) {
    this.handleInput.call(this.getElement("#book-text-area"));
  } else {
    this.getElement("#book-text-length").textContent = "";
  }

}

ReadableModal.prototype.getWrittenText = function({ writtenAt, writtenBy, name }) {

  /*
   * ReadableModal.getWrittenText
   * Returns the signature line of the readable or its name when it is unsigned
   */

  if(writtenAt === "" || writtenBy === "") {
    return `${name.capitalizeWords()}`;
  }

  return `Signed by ${writtenBy}\n${writtenAt}`;
  
}

ReadableModal.prototype.handleConfirm = function() {

  /*
   * ReadableModal.handleConfirm
   * Sends the written content to the server when the readable is writeable
   */

  if(!this.writeable) {
    return true;
  }

  // Get the content from the window
  let content = this.getElement("#book-text-area").value;

  gameClient.send(new WriteReadablePacket(content));

  return true;

}

export { ReadableModal };
