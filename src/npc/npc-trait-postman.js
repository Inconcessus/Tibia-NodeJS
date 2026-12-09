import { MAIL } from "#data/items/identifiers.js";
import { POSTMAN } from "#data/player-storage/quests/postman.js";

const PostOfficeClerk = function() {

  /*
   * PostOfficeClerk
   * Shared post-office behaviour: selling letters and parcels and explaining the mail system
   */

}

PostOfficeClerk.prototype.postOfficeStationeryState = function(input) {

  /*
   * PostOfficeClerk.postOfficeStationeryState
   * Routes a spoken stationery keyword to its sale, or null when none matches
   */

  if(this.matches(input, "letter") || this.matches(input, "letters")) {
    return this.postOfficeLetterState;
  }

  if(this.matches(input, "parcel") || this.matches(input, "parcels")) {
    return this.postOfficeParcelState;
  }

  return null;

}

PostOfficeClerk.prototype.postOfficeLetterState = function*({ player }) {

  /*
   * PostOfficeClerk.postOfficeLetterState
   * Sells the visitor a letter
   */

  let price = 8;

  if(POSTMAN.isMember(player)) {
    price = 5;
  }

  this.say(this.postOfficeOffer(player, "letter", price));

  if(!this.isConfirmation(yield)) {
    this.say(this.postOfficePurchaseDecline(player));
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, price)) {
    this.say(this.postOfficeNoMoney(player, "letter"));
    return this.baseState;
  }

  player.addThing(gameServer.database.createThing(MAIL.UNSTAMPED_LETTER));
  this.say(this.postOfficeLetterSuccess(player));
  return this.baseState;

}

PostOfficeClerk.prototype.postOfficeParcelState = function*({ player }) {

  /*
   * PostOfficeClerk.postOfficeParcelState
   * Sells the visitor a parcel with a label inside
   */

  let price = 15;

  if(POSTMAN.isMember(player)) {
    price = 10;
  }

  this.say(this.postOfficeOffer(player, "parcel", price));

  if(!this.isConfirmation(yield)) {
    this.say(this.postOfficePurchaseDecline(player));
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, price)) {
    this.say(this.postOfficeNoMoney(player, "parcel"));
    return this.baseState;
  }

  let parcel = gameServer.database.createThing(MAIL.UNSTAMPED_PARCEL);
  parcel.pushThing(gameServer.database.createThing(MAIL.LABEL));

  player.addThing(parcel);
  this.say(this.postOfficeParcelSuccess(player));
  return this.baseState;

}

PostOfficeClerk.prototype.postOfficePurchaseDecline = function(player) {

  /*
   * PostOfficeClerk.postOfficePurchaseDecline
   * The reply when the visitor declines a purchase
   */

  return "Ok.";

}

PostOfficeClerk.prototype.postOfficeOffer = function(player, type, price) {

  /*
   * PostOfficeClerk.postOfficeOffer
   * The question that offers a letter or parcel for sale
   */

  return `Do you want to buy a ${type} for ${price} gold?`;

}

PostOfficeClerk.prototype.postOfficeNoMoney = function(player, type) {

  /*
   * PostOfficeClerk.postOfficeNoMoney
   * The reply when the visitor cannot afford a letter or parcel
   */

  if(type === "parcel") {
    return "I am sorry, you have not enough gold to buy a parcel.";
  }

  return "Oh, you have not enough gold to buy a letter.";

}

PostOfficeClerk.prototype.postOfficeLetterSuccess = function(player) {

  /*
   * PostOfficeClerk.postOfficeLetterSuccess
   * The instructions handed over with a letter
   */

  return "Here it is. Don't forget to write the name of the receiver in the first line and the address in the second one before you put the letter in a mailbox.";

}

PostOfficeClerk.prototype.postOfficeParcelSuccess = function(player) {

  /*
   * PostOfficeClerk.postOfficeParcelSuccess
   * The instructions handed over with a parcel
   */

  return "Here you are. The label is inside the parcel. Write the name and the address of the receiver on it before you put the parcel in a mailbox.";

}

PostOfficeClerk.prototype.postOfficeMailState = function*({ player }) {

  /*
   * PostOfficeClerk.postOfficeMailState
   * Answers the offer to explain the mail system
   */

  if(this.isConfirmation(yield)) {
    this.say(this.postOfficeMailAnswer(player));
    return this.baseState;
  }

  this.say(this.postOfficeMailDecline(player));
  return this.baseState;

}

PostOfficeClerk.prototype.postOfficeMailAnswer = function(player) {

  /*
   * PostOfficeClerk.postOfficeMailAnswer
   * The mail-system explanation, reworded by some clerks
   */

  return "The Tibia Mail System enables you to send and receive letters and parcels. You can buy them here if you want.";

}

PostOfficeClerk.prototype.postOfficeMailDecline = function(player) {

  /*
   * PostOfficeClerk.postOfficeMailDecline
   * The reply when the visitor declines the explanation
   */

  return "Is there anything else I can do for you?";

}

export { PostOfficeClerk };
