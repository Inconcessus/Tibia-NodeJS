import CONST from "#const/constants.json" with { "type": "json" };
import { Container } from "../items/container.js";

const ContainerManager = function(player, containers) {

  /*
   * Class ContainerManager
   * Manager for all the containers that a player has opened (e.g., depot, backpacks, equipment, corpses)
   */

  // Must circular reference the player
  this.player = player;

  // Keep a set of the opened containers
  this.openedContainers = new Map();

}

ContainerManager.prototype.handleOpenParent = function(cid) {

  /*
   * ContainerManager.handleOpenParent
   * Open parent of the passed container
   */

  // Get the current container
  let container = this.getContainerFromId(cid);

  if(container === null) {
    return;
  }

  // Its parent
  let parent = container.getParent();

  // Toggle when unopened
  if(parent instanceof Container) {

    this.closeContainer(container); 

    if(!this.openedContainers.has(parent.getContainerId())) {
      this.openContainer(parent); 
    }

  }

}

ContainerManager.prototype.getContainerFromId = function(cid) {

  /*
   * ContainerManager.getContainerFromId
   * Returns the container that is referenced by a unique identifier
   */

  // Simple mapping of the container identifier
  switch(cid) {
    case CONST.CONTAINER.EQUIPMENT: return this.player.equipment;
    case CONST.CONTAINER.DEPOT: return this.getContainer(cid);
    case CONST.CONTAINER.KEYRING: return this.player.equipment.peekIndex(CONST.EQUIPMENT.KEYRING);
    case CONST.CONTAINER.MAILBOX: return this.getContainer(cid);
    case CONST.CONTAINER.TRADE: return this.player.equipment.peekIndex(CONST.EQUIPMENT.TRADEBOX);
    default: return this.getContainer(cid);
  }

}

ContainerManager.prototype.toggleMailbox = function(container) {

  /*
   * ContainerManager.toggleMailbox
   * Toggles the mailbox between open and closed
   */

  let mailbox = this.player.getMailbox();

  if(this.openedContainers.has(CONST.CONTAINER.MAILBOX)) {
    return this.closeContainer(mailbox);
  }

  // Overwrite the parent for position
  mailbox.setParent(container.getParent());
  this.openContainer(mailbox);

}

ContainerManager.prototype.toggleKeyring = function() {

  /*
   * ContainerManager.toggleKeyring
   * Toggles the keyring between open and closed
   */

  let keyring = this.player.getKeyring();

  if(this.openedContainers.has(CONST.CONTAINER.KEYRING)) {
    return this.closeContainer(keyring);
  }

  // Overwrite the parent for position
  this.openContainer(keyring);

}

ContainerManager.prototype.toggleDepot = function(container) {

  /*
   * ContainerManager.toggleDepot
   * Toggles the depot between open and closed
   */

  let depot = this.player.getDepot();

  // When opened close it
  if(this.openedContainers.has(CONST.CONTAINER.DEPOT)) {
    return this.closeContainer(depot);
  }

  // Overwrite the parent for the tile position
  depot.setParent(container.getParent());

  // Open it
  this.openContainer(depot);

}

ContainerManager.prototype.toggleContainer = function(container) {

  /*
   * ContainerManager.toggleContainer
   * Toggles a container between open and closed
   */

  // Either open or close it
  if(this.openedContainers.has(container.getContainerId())) {
    return this.closeContainer(container);
  }

  return this.openContainer(container);

}

ContainerManager.prototype.cleanup = function() {

  /*
   * ContainerManager.cleanup
   * Closes all the containers that are opened by the player
   */

  // Close all opened containers
  for(let container of this.getOpenedContainers()) {
    this.closeContainer(container);
  }

}

ContainerManager.prototype.checkContainer = function(container) {

  /*
   * ContainerManager.checkContainer
   * Confirms whether a player can still see a container and keep it open
   */

  // Walk up a nested container chain to get the parent tile or character
  let parentThing = container.getTopParent();

  // The parent is the player and can always remain opened
  if(parentThing === this.player) {
    return;
  }

  // The container is on a tile and not besides the player anymore
  if(!this.player.isBesidesThing(parentThing)) {
    return this.closeContainer(container);
  }

}

ContainerManager.prototype.getOpenedContainers = function() {

  /*
   * ContainerManager.getOpenedContainers
   * Returns the opened containers
   */

  return this.openedContainers.values();

}

ContainerManager.prototype.checkContainers = function() {

  /*
   * ContainerManager.checkContainers
   * Goes over all the containers to check whether they can still be opened by the character
   */

  for(let container of this.getOpenedContainers()) {
    this.checkContainer(container);
  }

}

ContainerManager.prototype.closeContainer = function(container) {

  /*
   * ContainerManager.closeContainer
   * Closes a container and writes it to disk
   */

  // Guard
  if(!this.openedContainers.has(container.getContainerId())) {
    return;
  }

  // Deference the container in a circular way
  this.openedContainers.delete(container.getContainerId());

  // Close the container
  this.player.closeContainer(container);

  // Virtual containers only borrow their world parent while they are opened
  if(container === this.player.getDepot() || container === this.player.getMailbox()) {
    container.setParent(null);
  }

}

ContainerManager.prototype.getContainer = function(cid) { 

  /*
   * ContainerManager.getContainer
   * Finds a container by completing a linear search in all opened containers
   */

  if(!this.openedContainers.has(cid)) {
    return null;
  }

  return this.openedContainers.get(cid);

}

ContainerManager.prototype.openContainer = function(container) {

  /*
   * ContainerManager.openContainer
   * Writes packet to open a container
   */

  // Is already opened
  if(this.openedContainers.has(container.getContainerId())) {
    return;
  }

  this.openedContainers.set(container.getContainerId(), container);

  return this.player.openContainer(container);

}

export { ContainerManager };
