import { MAIL } from "#data/items/identifiers.js";
import { Container } from "../items/container.js";
import { Readable } from "../items/readable.js";
import { ROLES } from "../player/roles.js";

const MailSystem = function() {

  /*
   * Class MailSystem
   * Stateless system that addresses, stamps and delivers mail between characters
   */

}

MailSystem.prototype.createPostmanParcel = function(message) {

  /*
   * MailSystem.createPostmanParcel
   * Creates a postman parcel with a specific message on it
   */

  let parcel = gameServer.database.createThing(MAIL.STAMPED_PARCEL);
  let letter = this.createPostmanLetter(message);

  // Add the Postmaster's letter to the parcel
  parcel.pushThing(letter);

  return parcel;

}

MailSystem.prototype.createPostmanLetter = function(message) {

  /*
   * MailSystem.createPostmanLetter
   * Creates a stamped letter written by the Postmaster
   */

  let letter = gameServer.database.createThing(MAIL.STAMPED_LETTER);
  letter.forceWriteContent(message, "The Postmaster");

  return letter;

}

MailSystem.prototype.canMail = function(thing) {

  /*
   * MailSystem.canMail
   * Returns true if an item can be mailed (is a parcel or letter)
   */

  return thing.id === MAIL.UNSTAMPED_PARCEL || thing.id === MAIL.UNSTAMPED_LETTER;

}

MailSystem.prototype.getLabel = function(parcel) {

  /*
   * MailSystem.getLabel
   * Attempts to find a label inside the parcel
   */

  // Not an unstamped parcel
  if(parcel.id !== MAIL.UNSTAMPED_PARCEL) {
    return null;
  }

  // Found a label
  for(let thing of parcel.getItems()) {
    if(thing.id === MAIL.LABEL) {
      return thing;
    }
  }

  return null;

}

MailSystem.prototype.getRecipient = function(thing) {

  /*
   * MailSystem.getRecipient
   * Attempts to read the recipient from a label or letter
   */

  // Get the recipient
  switch(thing.id) {
    case MAIL.UNSTAMPED_PARCEL: return this.getLabelRecipient(thing);
    case MAIL.UNSTAMPED_LETTER: return this.getLetterRecipient(thing);
    default: return null;
  }

}

MailSystem.prototype.getLetterRecipient = function(letter) {

  /*
   * MailSystem.getLetterRecipient
   * Attempts to read the recipient from a letter
   */

  return this.parseRecipient(letter.getContent());

}

MailSystem.prototype.getLabelRecipient = function(parcel) {

  /*
   * MailSystem.getLabelRecipient
   * Attempts to read the recipient from a label inside a parcel
   */

  // Find a label
  let label = this.getLabel(parcel);

  if(label === null) {
    return null;
  }

  return this.parseRecipient(label.getContent());

}

MailSystem.prototype.parseRecipient = function(content) {

  /*
   * MailSystem.parseRecipient
   * Reads the recipient from mail content: the first line is the recipient and any
   * further text must be separated from it by an empty line
   */

  if(content === null) {
    return null;
  }

  let lines = content.split("\n");

  // The recipient sits on the first line
  let firstLine = lines.shift().trim();

  if(firstLine === "") {
    return null;
  }

  // Only the recipient is present: nothing else on the label or letter
  if(lines.length === 0) {
    return firstLine;
  }

  // Additional text is allowed only when an empty line follows the recipient
  if(lines.shift().trim() !== "") {
    return null;
  }

  return firstLine;

}

MailSystem.prototype.stamp = function(thing) {

  /*
   * MailSystem.stamp
   * Returns the mailed thing, stamped
   */

  if(thing.id === MAIL.UNSTAMPED_PARCEL) {
    thing.id = MAIL.STAMPED_PARCEL;
    return thing;
  }

  if(thing.id === MAIL.UNSTAMPED_LETTER) {
    let stamped = gameServer.database.createThing(MAIL.STAMPED_LETTER);
    thing.copyContentTo(stamped);
    return stamped;
  }

  return thing;

}

MailSystem.prototype.post = function(sender, fromItem, fromWhere, fromIndex) {

  /*
   * MailSystem.post
   * Accepts an addressed parcel or letter from a sender and puts it in the post
   */

  // Can only add letters and parcels
  if(!this.canMail(fromItem)) {
    return sender.sendCancelMessage("You cannot add this item here.");
  }

  // Get the recipient from the label/letter
  let recipient = this.getRecipient(fromItem);

  if(recipient === null) {
    return sender.sendCancelMessage("You must add a recipient.");
  }

  // Player does not exist in the database (sync)
  if(!gameServer.world.playerHandler.doesPlayerExistByName(recipient)) {
    return sender.sendCancelMessage("A player with this name does not exist.");
  }

  // sendMail takes an array of things
  this.sendMail(recipient, [ this.pickUp(fromWhere, fromIndex) ]);

  sender.sendCancelMessage("The mail has been sent.");

}

MailSystem.prototype.broadcast = function(sender, fromItem, fromWhere, fromIndex) {

  /*
   * MailSystem.broadcast
   * Accepts a parcel or letter from staff and delivers a copy of it to every character, the sender included
   */

  if(sender.getRole() < ROLES.GAMEMASTER || !this.canMail(fromItem)) {
    return sender.sendCancelMessage("You cannot add this item here.");
  }

  // Every copy is parsed from this single serialization: the original itself is never delivered
  let original = this.pickUp(fromWhere, fromIndex);
  let serialized = JSON.stringify(original);
  original.cleanup();

  let online = this.broadcastOnline(serialized);
  let offline = gameServer.sqliteDatabase.addMailAll(serialized, this.getOnlineCharacterIds());

  sender.sendCancelMessage(`The mail has been sent to ${online + offline} characters.`);

}

MailSystem.prototype.broadcastOnline = function(serialized) {

  /*
   * MailSystem.broadcastOnline
   * Delivers a fresh copy of the serialized mail to every online character
   */

  let recipients = 0;

  for(let player of gameServer.world.playerHandler.getConnectedPlayers()) {
    this.deliver(player, [ gameServer.database.fromJSON(JSON.parse(serialized)) ]);
    recipients++;
  }

  return recipients;

}

MailSystem.prototype.getOnlineCharacterIds = function() {

  /*
   * MailSystem.getOnlineCharacterIds
   * Returns the identifiers of all online characters, whose mail lives in memory and not in the database
   */

  return Array.from(gameServer.world.playerHandler.getConnectedPlayers(), player => player.getCharacterId());

}

MailSystem.prototype.pickUp = function(fromWhere, fromIndex) {

  /*
   * MailSystem.pickUp
   * Removes the posted parcel or letter from where it was and returns it stamped
   */

  let thing = fromWhere.removeIndex(fromIndex, 1);
  fromWhere.refresh();

  // Always force close all spectators when sending mail
  if(thing instanceof Container || thing instanceof Readable) {
    thing.closeSpectators();
  }

  // Stamp the parcel or letter for mailing: a letter comes back as a new read-only item
  return this.stamp(thing);

}

MailSystem.prototype.sendMail = function(recipient, things) {

  /*
   * MailSystem.sendMail
   * Sends mail to the recipient (either online / offline)
   */

  // Check if player is online
  let player = gameServer.world.playerHandler.getPlayerByName(recipient);

  // Offline: write to the sqlite database by character identifier
  if(player === null) {
    return this.storeMail(recipient, things);
  }

  this.deliver(player, things);

  return true;

}

MailSystem.prototype.deliver = function(player, things) {

  /*
   * MailSystem.deliver
   * Pushes mail directly into the in-memory mailbox of an online player
   */

  for(let thing of things) {
    player.getMailbox().pushThing(thing);
  }

  player.sendCancelMessage("You've received mail.");

}

MailSystem.prototype.storeMail = function(recipient, things) {

  /*
   * MailSystem.storeMail
   * Writes the mail of an offline recipient to the database
   */

  let characterId = gameServer.world.playerHandler.getPlayerIdByName(recipient);

  if(characterId === null) {
    return false;
  }

  gameServer.sqliteDatabase.addMailMultiple(characterId, things);

  return true;

}

export { MailSystem };
