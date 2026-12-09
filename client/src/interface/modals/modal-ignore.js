import { Modal } from "./modal.js";
import { IgnoreAddPacket, IgnoreRemovePacket } from "../../network/protocol.js";

const IgnoreModal = function(element) {

  /*
   * Class IgnoreModal
   * Modal that lists the ignored players in a select box and allows adding and removing names
   */

  // Inherit from modal
  Modal.call(this, element);

  // Adding by the plus button (or enter) and removing the selected name by the minus button
  this.getElement("#ignore-add").addEventListener("click", this.handleAdd.bind(this));
  this.getElement("#ignore-remove").addEventListener("click", this.handleRemove.bind(this));
  this.getElement("#ignore-name").addEventListener("keyup", this.handleKeyUp.bind(this));
  this.acceptLettersOnly("#ignore-name");

}

IgnoreModal.prototype = Object.create(Modal.prototype);
IgnoreModal.prototype.constructor = IgnoreModal;

IgnoreModal.prototype.handleOpen = function() {

  /*
   * IgnoreModal.handleOpen
   * Renders the current list and focuses the input when the modal opens
   */

  this.render();

  setTimeout(() => this.getElement("#ignore-name").focus());

}

IgnoreModal.prototype.handleKeyUp = function(event) {

  /*
   * IgnoreModal.handleKeyUp
   * Adds the entered name when enter is pressed in the input
   */

  if(event.key === "Enter") {
    this.handleAdd();
  }

}

IgnoreModal.prototype.handleAdd = function() {

  /*
   * IgnoreModal.handleAdd
   * Requests the server to ignore the entered name: the server echoes the new list
   */

  let input = this.getElement("#ignore-name");

  // Normalize to the server's canonical casing so the ignore matches by exact name
  let name = input.value.trim().capitalize();

  if(name === "") {
    return;
  }

  if(gameClient.player.ignored.has(name)) {
    return gameClient.interface.setCancelMessage("This player is already ignored.");
  }

  input.value = "";

  gameClient.send(new IgnoreAddPacket(name));

}

IgnoreModal.prototype.handleRemove = function() {

  /*
   * IgnoreModal.handleRemove
   * Requests the server to stop ignoring the selected name: the server echoes the new list
   */

  let name = this.getElement("#ignore-select").value;

  // No name is selected in the list
  if(name === "") {
    return;
  }

  gameClient.send(new IgnoreRemovePacket(name));

}

IgnoreModal.prototype.render = function() {

  /*
   * IgnoreModal.render
   * Rebuilds the select box of ignored names from the player state
   */

  let select = this.getElement("#ignore-select");
  select.replaceChildren();

  // Not logged in yet
  if(gameClient.player === null) {
    return;
  }

  // Add an option for each ignored name in alphabetical order
  for(let name of Array.from(gameClient.player.ignored).sort()) {

    let option = document.createElement("option");
    option.value = name;
    option.textContent = name;

    select.appendChild(option);

  }

}

export { IgnoreModal };
