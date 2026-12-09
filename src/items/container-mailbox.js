import CONST from "#const/constants.json" with { "type": "json" };
import { Container } from "./container.js";
import { MAIL, CONTAINERS } from "#data/items/identifiers.js";
import { MailboxPacket } from "../network/protocol.js";

const MailboxContainer = function(player, items) {

  /*
   * Class MailboxContainer
   * Container for the player mailbox: all mailboxes are shared
   */

  // Inherits from container with a specific size one
  Container.call(this, CONTAINERS.MAILBOX, 1);

  // Reference the player that owns the mailbox
  this.player = player;

  // Mailboxs have a single constant identifier
  this.buffer = new Array();

  // Deserialize items
  for(let item of items) {
    this.pushThing(gameServer.database.fromJSON(item));
  }

}

MailboxContainer.prototype = Object.create(Container.prototype);
MailboxContainer.prototype.constructor = MailboxContainer;

MailboxContainer.prototype.getContainerId = function() {

  /*
   * MailboxContainer.getContainerId
   * Returns the hardcoded container id of a mailbox
   */

  return CONST.CONTAINER.MAILBOX;

}

MailboxContainer.prototype.canReceive = function(thing) {

  /*
   * MailboxContainer.canReceive
   * Returns true if the mailbox can receive the item
   */

  return thing.id === MAIL.STAMPED_PARCEL || thing.id === MAIL.STAMPED_LETTER;

}

MailboxContainer.prototype.getNumberMailItems = function() {

  /*
   * MailboxContainer.getNumberMailItems
   * Returns the total number of items waiting in the mailbox, including the buffer
   */

  return this.getNumberItems() + this.buffer.length;

}

MailboxContainer.prototype.informOwner = function() {

  /*
   * MailboxContainer.informOwner
   * Writes the current number of mailbox items to the owning player
   */

  // During deserialization the player socket handler does not exist yet
  if(this.player.socketHandler === undefined) {
    return;
  }

  this.player.write(new MailboxPacket(this));

}

MailboxContainer.prototype.pushThing = function(thing) {

  /*
   * MailboxContainer.pushThing
   * Adds thing to the mailbox
   */

  // Safety check
  if(!this.canReceive(thing)) {
    return;
  }

  // Save to the buffer for later or add it to the available slot in the container
  if(this.isFull()) {
    this.buffer.push(thing);
  } else {
    Container.prototype.add.call(this, thing);
  }

  this.informOwner();

}

MailboxContainer.prototype.removeIndex = function(index, count) {

  /*
   * MailboxContainer.removeIndex
   * Removes an item from the mailbox and pushes the next buffered item in its place
   */

  // Remove
  let thing = Container.prototype.removeIndex.call(this, index, count);

  // Stuff in the buffer: FIFO
  if(this.buffer.length > 0) {
    this.pushThing(this.buffer.shift());
  }

  this.refresh();
  this.informOwner();

  return thing;

}

MailboxContainer.prototype.getAddRefusal = function() {

  /*
   * MailboxContainer.getAddRefusal
   * Cannot add items to mailboxes except through mail
   */

  return "You cannot add items to a mailbox.";

}

MailboxContainer.prototype.toJSON = function() {

  /*
   * MailboxContainer.toJSON
   * Serializes the items of the depot to an array
   */

  // Items and the buffer together
  return this.items.concat(this.buffer);

}

export { MailboxContainer };
