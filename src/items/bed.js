import { SEX } from "../player/sex.js";
import { Item } from "./item.js";
import { HouseTile } from "../systems/house-tile.js";

const Bed = function(id) {

  /*
   * Class Bed
   * Wrapper for a house bed
   */

  // Inherits from Item
  Item.call(this, id);

  this.sleeper = null;

}

Bed.prototype = Object.create(Item.prototype);
Bed.prototype.constructor = Bed;

Bed.prototype.getLookText = function(adjacent, los) {

  /*
   * Bed.getLookText
   * Returns the look text when a player looks at the bed
   */

  // Looking at bed
  if(this.sleeper === null) {
    return Item.prototype.getLookText.call(this, adjacent, los);
  }

  // Add the sleeper
  return Item.prototype.getLookText.call(this, adjacent, los) + ` ${this.sleeper} is sleeping there.`;

}

Bed.prototype.setSleeper = function(name) {

  /*
   * Bed.setSleeper
   * Sets the name of the sleeper on the bed
   */

  this.sleeper = name;

}

Bed.prototype.getSleeperId = function(sex) {

  /*
   * Bed.getSleeperId
   * Returns the identifier of the bed with a sleeper inside it
   */

  if(sex === SEX.FEMALE) {
    return this.getAttribute("femaleSleeper");
  }

  return this.getAttribute("maleSleeper");

}

Bed.prototype.handleUse = function(player) {

  /*
   * Bed.handleUse
   * Fired when any bed is used
   */

  // Must be within a house
  if(!(this.getParent() instanceof HouseTile)) {
    return player.sendCancelMessage("You cannot sleep here.");
  }

  // Get the partner bed
  let partner = this.getPartner();

  if(partner === null) {
    return;
  }

  if(!(partner instanceof Bed)) {
    return;
  }

  // Occupied
  if(partner.sleeper) {
    return player.sendCancelMessage(`${partner.sleeper} is already sleeping here.`);
  }

  let selfIdentifier = this.getSleeperId(player.getSex().getSex());
  let partnerIdentifier = partner.getSleeperId(player.getSex().getSex());

  // Both must have identifiers
  if(selfIdentifier === null || partnerIdentifier === null) {
    return;
  }

  // Create objects to replace
  let one = gameServer.database.createThing(selfIdentifier);
  let two = gameServer.database.createThing(partnerIdentifier);

  if(one === null || two === null) {
    return;
  }

  // Set player name of who sleeps
  one.setSleeper(player.getName());
  two.setSleeper(player.getName());

  this.replace(one);
  partner.replace(two);

  // Also assign to the player so we can wake up
  player.sleepHandler.setSleeping(
    this.id,
    this.getPosition(),
    partner.id,
    partner.getPosition()
  );

  // Disconnect from server
  player.disconnect();

}

Bed.prototype.getPartner = function() {

  /*
   * Bed.getPartner
   * Returns the partner piece of the bed
   */

  let tile = this.getPartnerTile();

  for(let item of tile.items) {
    if(item instanceof Bed) {
      return item;
    }
  }

  return null;

}

Bed.prototype.getPartnerTile = function() {

  /*
   * Bed.getPartnerTile
   * Returns the tile of the partner piece of the bed
   */

  let positionParent = this.getParent().getPosition();
  let positionPartner = this.getPartnerDirection(positionParent);
 
  return gameServer.world.getTileFromWorldPosition(positionPartner);

}

Bed.prototype.getPartnerDirection = function(position) {

  /*
   * Bed.getPartnerDirection
   * Returns the position of the partner piece of the bed from the configured direction
   */

  // Map the direction to a tile
  switch(this.getAttribute("partnerDirection")) {
    case "north": return position.north();
    case "east": return position.east();
    case "south": return position.south();
    case "west": return position.west();
  }

}

export { Bed };
