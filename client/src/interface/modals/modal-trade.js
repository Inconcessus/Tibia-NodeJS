import { Modal } from "./modal.js";
import { Slot } from "../slot.js";
import { ImageLoader } from "../../rendering/image-loader.js";

import { TradeAcceptPacket, TradeCancelPacket } from "../../network/protocol.js";

const TradeModal = function(element) {

  /*
   * Class TradeModal
   * Wrapper for the modal that can open chat windows
   */

  // Inherit from modal
  Modal.call(this, element);

  [ this.columnOne, this.columnTwo ] = Array.from(document.querySelectorAll("#trade-modal .trade-column")).map(x => x.parentElement);

  this.slotsLeft = new Array();
  this.slotsRight = new Array();

  // Create the requested number of slots in the container
  for(let i = 0; i < 10; i++) {
    this.slotsLeft.push(new Slot(Slot.createNewElement(), i));
  }

  for(let i = 0; i < 10; i++) {
    this.slotsRight.push(new Slot(Slot.createNewElement(), i));
  }

  this.slotsLeft.forEach(x => this.columnOne.children[1].appendChild(x.getElement()));
  this.slotsRight.forEach(x => this.columnTwo.children[1].appendChild(x.getElement()));

}

TradeModal.prototype = Object.create(Modal.prototype);
TradeModal.prototype.constructor = TradeModal;

TradeModal.prototype.handleCancel = function() {

  /*
   * TradeModal.handleCancel
   * Callback fired when the trade is cancelled
   */

  gameClient.send(new TradeCancelPacket());

  return true;

}

TradeModal.prototype.handleClose = TradeModal.prototype.handleCancel;

TradeModal.prototype.handleConfirm = function() {

  /*
   * TradeModal.handleConfirm
   * Callback fired when confirm action is pressed
   */

  gameClient.send(new TradeAcceptPacket());

  return false;

}

TradeModal.prototype.handleRender = function() {

  /*
   * TradeModal.handleRender
   * Renders the items of the tradebox and the offerbox in their slots
   */

  let k = gameClient.player.equipment.tradebox.items;
  this.slotsLeft.forEach(function(x, i) {
    if(k[i]) {
      x.setItem(k[i]);
      x.render();
    } else {
      x.setItem(null);
      x.render(ImageLoader.ITEM)
    }
  });

  this.columnOne.children[2].textContent = `Weight: ${gameClient.player.equipment.tradebox.weight.ounces()}`;

  if(gameClient.player.equipment.tradebox.accepted) {
    this.columnOne.children[1].classList.add("accepted");
  } else {
    this.columnOne.children[1].classList.remove("accepted");
  }

  // The offer container is not opened: render one column
  if(!gameClient.player.containerSystem.openedContainers.has(CONST.CONTAINER.OFFER)) {
    return this.columnTwo.style.display = "none";
  }

  this.columnTwo.style.display = "block";

  k = gameClient.player.containerSystem.getContainer(CONST.CONTAINER.OFFER).getItems()

  if(gameClient.player.containerSystem.getContainer(CONST.CONTAINER.OFFER).accepted) {
    this.columnTwo.children[1].classList.add("accepted");
  } else {
    this.columnTwo.children[1].classList.remove("accepted");
  }

  this.slotsRight.forEach(function(x, i) {
    if(k[i]) {
      x.setItem(k[i]);
      x.render();
    } else {
      x.setItem(null);
      x.render(ImageLoader.ITEM)
    }
  });

  this.columnTwo.children[2].textContent = `Weight: ${gameClient.player.containerSystem.getContainer(CONST.CONTAINER.OFFER).weight.ounces()}`;
}

export { TradeModal };
