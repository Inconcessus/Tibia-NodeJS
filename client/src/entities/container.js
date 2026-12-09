import { Item } from "./item.js";
import { Slot } from "../interface/slot.js";
import { ImageLoader } from "../rendering/image-loader.js";
import { InteractiveWindow } from "../interface/windows/window.js";
import { ContainerParentPacket } from "../network/protocol.js";

const Container = function(properties) {

  /*
   * Class Container
   * Wrapper for containers
   */

  // Inherits from container with count zero
  Item.call(this, properties.id);

  // The number of slots in the container and its identifier
  this.cid = properties.cid;
  this.size = properties.size;
  this.title = properties.title;
  this.items = properties.items;
  this.nested = properties.nested;
  this.weight = properties.weight;

  // Also create the DOM
  this.createDOM();

}

Container.prototype = Object.create(Item.prototype);
Container.prototype.constructor = Container;

Container.prototype.getContainerId = function() {

  /*
   * Container.getContainerId
   * Returns the container identifier
   */

  return this.cid;

}

Container.prototype.getTitle = function() {

  /*
   * Container.getTitle
   * Returns the title of the container
   */

  // Overwrite keyring name
  if(this.getContainerId() === CONST.CONTAINER.KEYRING) {
    return `Keyring`;
  }

  return `${this.title.capitalizeWords().truncate(24)}`;

}

Container.prototype.getWeightString = function() {

  /*
   * Container.getWeightString
   * Returns the total container weight formatted as an oz string
   */

  return `${Math.round(this.weight / 100)}oz`;

}

Container.prototype.createDOM = function(title) {

  /*
   * Container.createDOM
   * Creates the DOM for the container
   */

  // Adds the slots to the existing window body
  this.slots = this.createSlotsDOM();
  this.setItems(this.items);

  // Create an interactive window
  this.interactiveWindow = this.createInteractiveWindow(this.cid);
  this.interactiveWindow.setTitle(this.getTitle());
  this.interactiveWindow.setContent(this.slots.map(slot => slot.getElement()));

  // Attach a listener to the window close event to inform the server of container close
  this.interactiveWindow.on("close", this.close.bind(this));

  // Enable or disable parent
  if(this.nested) {
    this.interactiveWindow.on("parent", this.requestOpenParent.bind(this));
  } else {
    this.interactiveWindow.element.querySelector('button[action="parent"]').remove();
  }

  // Open the window in the client
  gameClient.interface.windowManager.openWindow(this.interactiveWindow);
  gameClient.interface.windowManager.addEventListeners(this.interactiveWindow);

  // The body is laid out now, so read its real column count and cap the resize
  // handle at the full-content height (the compact layout drops the cap entirely)
  this.interactiveWindow.setMaxHeight(this.getMaxHeightPixels());

}

Container.prototype.requestOpenParent = function() {

  /*
   * Container.requestOpenParent
   * Asks the server to open the parent of this container
   */

  gameClient.send(new ContainerParentPacket(this.getContainerId()));

}

Container.prototype.createInteractiveWindow = function(index) {

  /*
   * Container.createInteractiveWindow
   * Creates a copy of the container DOM prototype
   */

  // Copy over the container prototype from the DOM
  let element = document.getElementById("container-prototype").content.firstElementChild.cloneNode(true);

  // Set the index to the window
  element.setAttribute("data-container-index", index);

  return new InteractiveWindow(element);

}

Container.prototype.close = function() {

  /*
   * Container.close
   * Callback fired when the container is closed
   */

  // Dereference the container
  gameClient.player.containerSystem.closeContainer(this);

}

Container.prototype.peekIndex = function(index) {

  /*
   * Container.peekIndex
   * Peeks at an item in a given index
   */

  // The slot does not exist
  if(index < 0 || index >= this.items.length) {
    return null;
  }

  return this.items[index];

}

Container.prototype.getMaxHeightPixels = function() {

  /*
   * Container.getMaxHeightPixels
   * Returns the full-content height in pixels: how many slot rows the slots need
   * at the body's real width, which decides how many columns actually fit per row
   */

  // A slot cell is the SLOT_SIZE background plus its 2px CSS margin on both sides
  let cell = ImageLoader.SLOT_SIZE + 4;

  let body = this.interactiveWindow.body;
  let style = window.getComputedStyle(body);
  let inner = body.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  let columns = Math.max(1, Math.floor(inner / cell));

  return cell * Math.ceil(this.size / columns);

}

Container.prototype.setWeight = function(weight) {

  /*
   * Container.setWeight
   * Updates the stored weight and refreshes the window title
   */

  this.weight = weight;
  this.updateTitle();

}

Container.prototype.updateTitle = function() {

  /*
   * Container.updateTitle
   * Refreshes the window title (which includes the weight) if the window already exists
   */

  if(this.interactiveWindow !== undefined) {
    this.interactiveWindow.setTitle(this.getTitle());
  }

}

Container.prototype.setItems = function(items, weight) {

  /*
   * Container.setItems
   * Sets the items of a container and renders it
   */

  this.items = items;

  // A full refresh of an opened container also carries an updated weight
  if(weight !== undefined) {
    this.weight = weight;
    this.updateTitle();
  }

  // Overwrite with available items
  for(let i = 0; i < this.size; i++) {
    if(i < this.items.length) {
      this.slots[i].setItem(this.items[i]);
    } else {
      this.slots[i].setItem(null);
    }
  } 

  // Call to render the container
  this.render();

}

Container.prototype.render = function() {

  /*
   * Container.render
   * Renders the container and slots
   */

  // The keyring is the one container that knows every item inside it is a key
  for(let slot of this.slots) {

    if(this.getContainerId() === CONST.CONTAINER.KEYRING) {
        slot.renderKey();
    } else if(this.getContainerId() === CONST.CONTAINER.MAILBOX) {
        slot.renderMailbox();
    } else {
        slot.render(ImageLoader.ITEM);
    }

  }

}

Container.prototype.createSlotsDOM = function() {

  /*
   * Container.createSlotsDOM
   * Creates the model for the body that contains slots
   */

  // Container for all the slots
  let slots = new Array();

  // Create the requested number of slots in the container
  for(let i = 0; i < this.size; i++) {
    slots.push(new Slot(Slot.createNewElement(), i));
  }

  return slots;

}

export { Container };
