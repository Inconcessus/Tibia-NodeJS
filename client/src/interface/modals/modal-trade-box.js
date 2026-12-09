import { Modal } from "./modal.js";
import { Slot } from "../slot.js";
import { ImageLoader } from "../../rendering/image-loader.js";

const TradeboxModal = function(element) {

  /*
   * Class TradeboxModal
   * Wrapper for the modal that can open chat windows
   */

  // Inherit from modal
  Modal.call(this, element);

  [ this.columnOne ] = Array.from(document.querySelectorAll("#trade-box-modal .trade-column")).map(x => x.parentElement);

  this.slotsLeft = new Array();

  // Create the requested number of slots in the container
  for(let i = 0; i < 10; i++) {
    this.slotsLeft.push(new Slot(Slot.createNewElement(), i));
  }

  this.slotsLeft.forEach(x => this.columnOne.children[1].appendChild(x.getElement()));

}

TradeboxModal.prototype = Object.create(Modal.prototype);
TradeboxModal.prototype.constructor = TradeboxModal;

TradeboxModal.prototype.handleRender = function() {

  /*
   * TradeboxModal.handleRender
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

}

export { TradeboxModal };
