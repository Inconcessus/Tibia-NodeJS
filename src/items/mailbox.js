import { Item } from "./item.js";

const Mailbox = function(id) {

  /*
   * Class Mailbox
   * The mailbox item that mail is posted into: what happens to the mail afterwards belongs to the mail system
   */

  Item.call(this, id);

}

Mailbox.prototype = Object.create(Item.prototype);
Mailbox.prototype.constructor = Mailbox;

Mailbox.prototype.handleUse = function(player) {

  /*
   * Mailbox.handleUse
   * Callback fired when a mailbox is used
   */

  return player.containerManager.toggleMailbox(this);

}

export { Mailbox };
