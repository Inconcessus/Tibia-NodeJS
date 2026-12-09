import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { RETVAL_HOUSE } from "#systems/house-system.js";
import { Guildhall } from "#systems/guildhall.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the Elmar script that handles all house affairs
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Welcomes a player when Elmar accepts the conversation focus
   */

  this.say(`Welcome, ${player.getName()}. Ask me about a house, about rent, or say leave house to give up the one you have.`);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Handles the focused player explicitly ending the conversation
   */

  this.say("Good day to you.");

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Handles Elmar's house keywords
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Elmar. I keep the deeds of every house in the land.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the landlord: ask me about a house, about rent, or say leave house to give up the one you have.");
      continue;
    }
    if(this.matches(input, "leave") || this.matches(input, "leave", "house")) {
      return this.leaveState;
    }
    if(this.matches(input, "house")) {
      return this.houseState;
    }
    if(this.matches(input, "rent")) {
      return this.rentState;
    }
    if(this.matches(input, "help")) {
      this.say("Ask me about a house to rent one, about rent to prepay it, or say leave house to give yours up.");
      continue;
    }

  }

}

NPCScript.prototype.houseState = function*(context) {

  /*
   * NPCScript.houseState
   * Checks whether Elmar can offer a requested house
   */

  let house = gameServer.world.houseSystem.getPlayerHouse(context.player.getCharacterId());

  if(house !== null) {
    this.say("You already own a house.");
    return this.baseState;
  }

  this.say("Which house would you like to rent? Tell me its name.");

  let rentalHouse = gameServer.world.houseSystem.getHouseByName(yield);

  if(rentalHouse === null) {
    this.say("I keep no deed by that name.");
    return this.baseState;
  }

  // A guildhall is leased through the Baron and never through the landlord
  if(rentalHouse instanceof Guildhall) {
    this.say("Guildhalls are the Baron's business, not mine. Seek him out in Edron.");
    return this.baseState;
  }

  if(rentalHouse.isOwned()) {
    this.say("This house is already owned.");
    return this.baseState;
  }

  // Set context and proceed
  context.rentalHouse = rentalHouse;

  return this.finaliseHouseState;

}

NPCScript.prototype.finaliseHouseState = function*({ player, rentalHouse }) {

  /*
   * NPCScript.finaliseHouseState
   * Confirms and completes a checked house rental
   */

  let shopNote = "";

  if(rentalHouse.isShop()) {
    shopNote = " This house is a shop.";
  }

  this.say(`Taking the deed to ${rentalHouse.name} in ${rentalHouse.city} calls for a downpayment of ${rentalHouse.getDownpayment()} gold coins, after which the rent is ${rentalHouse.getRent()} gold coins a period.${shopNote} Would you like to rent it?`);

  if((yield) !== "yes") {
    this.say("Another time, perhaps.");
    return this.baseState;
  }

  // Try renting the house
  let result = gameServer.world.houseSystem.rentHouse(player, rentalHouse);

  switch(result) {
    case RETVAL_HOUSE.NOT_PREMIUM:
      this.say("Only premium tenants may hold that house.");
      break;
    case RETVAL_HOUSE.SUCCESS:
      this.say(`The house is yours and its rent is paid through ${rentalHouse.getRentPaidUntilDate()}.`);
      break;
    case RETVAL_HOUSE.NOT_ENOUGH_MONEY:
      this.say(`You need ${rentalHouse.getDownpayment()} gold coins in your backpack for the downpayment.`);
      break;
    case RETVAL_HOUSE.HOUSE_ALREADY_OWNED:
      this.say("That house already has an owner.");
      break;
    case RETVAL_HOUSE.ALREADY_OWNS_HOUSE:
      this.say("You already own a house.");
      break;
    default:
      this.say("I cannot complete that rental.");
      break;
  }

  // Done
  return this.baseState;

}

NPCScript.prototype.rentState = function*({ player }) {

  /*
   * NPCScript.rentState
   * Prepays an existing house lease through Elmar
   */

  let house = gameServer.world.houseSystem.getPlayerHouse(player.getCharacterId());

  if(house === null) {
    this.say("You do not own a house.");
    return this.baseState;
  }

  let paidUntil = house.getRentPaidUntilDate();
  this.say(`The rent for ${house.name} is ${house.getRent()} gold coins and is paid through ${paidUntil}. Would you like to prepay another period?`);

  if((yield) !== "yes") {
    this.say("Another time, perhaps.");
    return this.baseState;
  }

  let result = gameServer.world.houseSystem.payRent(player, house);

  switch(result) {
    case RETVAL_HOUSE.SUCCESS: {
      let nextDue = house.getRentPaidUntilDate();
      this.say(`Your rent is now paid through ${nextDue}.`);
      break;
    }
    case RETVAL_HOUSE.NO_HOUSE:
      this.say("You do not own a house.");
      break;
    case RETVAL_HOUSE.PREPAY_LIMIT:
      this.say(`I may only take ${gameServer.world.houseSystem.getMaximumPrepaidPeriods()} periods in advance.`);
      break;
    case RETVAL_HOUSE.NOT_ENOUGH_MONEY:
      this.say(`You need ${house.getRent()} gold coins in your backpack.`);
      break;
    default:
      this.say("I cannot accept that rent payment.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.leaveState = function*({ player }) {

  /*
   * NPCScript.leaveState
   * Gives up the lease of the house owned by the player
   */

  let house = gameServer.world.houseSystem.getPlayerHouse(player.getCharacterId());

  if(house === null) {
    this.say("You do not own a house.");
    return this.baseState;
  }

  this.say(`Do you really want to leave ${house.name}? Your belongings will be sent to you and the rent you paid is not returned.`);

  if((yield) !== "yes") {
    this.say("Another time, perhaps.");
    return this.baseState;
  }

  let result = gameServer.world.houseSystem.leaveHouse(player, house);

  switch(result) {
    case RETVAL_HOUSE.SUCCESS:
      this.say(`You have left ${house.name}. Your belongings are on their way to you.`);
      break;
    case RETVAL_HOUSE.NO_HOUSE:
      this.say("You do not own a house.");
      break;
    case RETVAL_HOUSE.NOT_OWNER:
      this.say("That house is not yours to leave.");
      break;
    default:
      this.say("I cannot end that lease.");
      break;
  }

  return this.baseState;

}

export { NPCScript };
