import { ContainerClosePacket } from "../network/protocol.js";
import { Container } from "./container.js";
import { TradeBox } from "./trade-box.js";

const ContainerSystem = function() {

  /*
   * Class ContainerSystem
   * Wrapper for the handler for containers
   */

  // Keep track of all opened containers
  this.openedContainers = new Map();

}

ContainerSystem.prototype.getOpenedContainers = function() {

  /*
   * ContainerSystem.getOpenedContainers
   * Returns the number of opened containers
   */

  return Array.from(this.openedContainers.values());

}

ContainerSystem.prototype.render = function() {

  /*
   * ContainerSystem.render
   * Renders all the open containers each frame
   */

  for(let container of this.getOpenedContainers()) {
    container.render()
  }

}

ContainerSystem.prototype.closeAllContainers = function() {

  /*
   * ContainerSystem.closeAllContainers
   * Cleanup function to close all containers
   */

  // Cleanup all containers
  for(let container of this.getOpenedContainers()) {
    this.removeContainer(container.getContainerId());
  }

}

ContainerSystem.prototype.removeContainer = function(id) {

  /*
   * ContainerSystem.removeContainer
   * Removes a container from the DOM
   */

  let container = this.getContainer(id);

  if(container === null) {
    return;
  }

  // Clean up the element from the DOM
  try {
  container.interactiveWindow.remove();
  } catch {} 

  // Remove the reference from the player
  this.openedContainers.delete(container.getContainerId());

  // Hotkeys can no longer reach the items of the closed container
  gameClient.interface.hotkeyBar.render();

}

ContainerSystem.prototype.closeContainer = function(container) {

  /*
   * ContainerSystem.closeContainer
   * Closes the container and removes it from the graphical user interface
   */

  // Inform the server of close
  gameClient.send(new ContainerClosePacket(container.getContainerId()));

}

ContainerSystem.prototype.updateContainerWeight = function(packet) {

  /*
   * ContainerSystem.updateContainerWeight
   * Updates only the visible weight of an already opened container without re-rendering its items
   */

  let container = this.getContainer(packet.cid);

  // Not opened, or a container
  if(container === null) {
    return;
  }

  container.setWeight(packet.weight);

}

ContainerSystem.prototype.getContainer = function(id) {

  /*
   * ContainerSystem.getContainer
   * Returns the container based on the identifier
   */

  // Container identifier 0 refers to the players own equipment
  if(id === CONST.CONTAINER.EQUIPMENT) {
    return gameClient.player.equipment;
  }

  // Map to the trade box (always opened)
  if(id === CONST.CONTAINER.TRADE) {
    return gameClient.player.equipment.tradebox;
  }

  if(!this.openedContainers.has(id)) {
    return null;
  }

  return this.openedContainers.get(id);

}

ContainerSystem.prototype.openContainer = function(packet) {

  /*
   * ContainerSystem.openContainer
   * Opens a container and adds it to the DOM
   */

  let currentContainer = this.getContainer(packet.cid);

  // Already opened: just overwrite the items
  if(currentContainer !== null) {
    currentContainer.setItems(packet.items, packet.weight);
    return gameClient.interface.hotkeyBar.render();
  }

  // Either new trade box
  if(packet.cid === CONST.CONTAINER.OFFER) {
    this.openedContainers.set(packet.cid, new TradeBox(packet));
  } else {
    this.openedContainers.set(packet.cid, new Container(packet));
  }

  // Open trade modal
  if(packet.cid === CONST.CONTAINER.OFFER) {
    gameClient.interface.modalManager.open("trade-modal");
  }

  // Hotkeys can reach the items of the opened container
  gameClient.interface.hotkeyBar.render();

}

ContainerSystem.prototype.findItem = function(binding) {

  /*
   * ContainerSystem.findItem
   * Returns the slot object of the first item matching a hotkey binding in the equipment or an opened container, or null
   */

  let equipment = gameClient.player.equipment;

  for(let index of equipment.slots.keys()) {
    if(this.isItemAt(equipment, index, binding)) {
      return this.getSlotObject(equipment, index);
    }
  }

  for(let container of this.getOpenedContainers()) {

    // The other party of a trade offers items that are not the player's
    if(container instanceof TradeBox) {
      continue;
    }

    for(let index = 0; index < container.items.length; index++) {
      if(this.isItemAt(container, index, binding)) {
        return this.getSlotObject(container, index);
      }
    }

  }

  return null;

}

ContainerSystem.prototype.isItemAt = function(container, index, binding) {

  /*
   * ContainerSystem.isItemAt
   * Returns true when the slot of the container holds an item matching the binding identifier and fluid
   */

  let item = container.peekIndex(index);

  if(item === null || item.getId() !== binding.id) {
    return false;
  }

  // A vial only matches the fluid it was bound with
  return binding.fluid === null || item.getFluidType() === binding.fluid;

}

ContainerSystem.prototype.getSlotObject = function(container, index) {

  /*
   * ContainerSystem.getSlotObject
   * Returns the interaction object that addresses a slot of a container
   */

  return new Object({
    "source": CONST.SPACE.SLOT,
    "which": container,
    "index": index
  });

}

export { ContainerSystem };
