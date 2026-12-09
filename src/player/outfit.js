import { OUTFITS } from "#data/outfits/outfits.js";

const Outfit = function({ id, details = 0 }) {

  /*
   * Class Outfit
   * Container for a creature outfit (player, npc, monster)
   */

  this.id = id;
  this.details = Outfit.packDetails(details);

}

Outfit.packDetails = function(details) {

  /*
   * Outfit.packDetails
   * Normalizes the outfit details to a single uint32
   */

  // Already packed (or an item identifier)
  if(typeof details === "number") {
    return details;
  }

  // Unsigned coercion: a signed << 24 on the high feet byte would pack negative
  return (details.head + (details.body << 8) + (details.legs << 16) + (details.feet << 24)) >>> 0;

}

Outfit.prototype.requiresPremium = function() {

  /*
   * Outfit.requiresPremium
   * Returns true when the looktype can only be worn by premium accounts
   */

  if(!OUTFITS.has(this.id)) {
    return false;
  }

  return OUTFITS.get(this.id).premium;

}

Outfit.prototype.isItem = function() {

  /*
   * Outfit.isItem
   * Returns true if the outfit disguises the creature as an item (look type 0)
   */

  return this.id === 0;

}

Outfit.prototype.getHead = function() {

  /*
   * Outfit.getHead
   * Returns the outfit head color
   */

  return this.details & 0xFF;

}

Outfit.prototype.getBody = function() {

  /*
   * Outfit.getBody
   * Returns the outfit body color
   */

  return (this.details >>> 8) & 0xFF;

}

Outfit.prototype.getLegs = function() {

  /*
   * Outfit.getLegs
   * Returns the outfit legs color
   */

  return (this.details >>> 16) & 0xFF;

}

Outfit.prototype.getFeet = function() {

  /*
   * Outfit.getFeet
   * Returns the feet color
   */

  return (this.details >>> 24) & 0xFF;

}

Outfit.prototype.getId = function() {

  /*
   * Outfit.getId
   * Returns the identifier of the outfit
   */

  return this.id;

}

Outfit.prototype.getDetails = function() {

  /*
   * Outfit.getDetails
   * Returns the details as a uint32 (packed colors, or the item identifier for a disguise)
   */

  return this.details;

}

Outfit.prototype.copy = function() {

  /*
   * Outfit.copy
   * Returns a memory copy of the outfit
   */

  return new Outfit({ "id": this.getId(), "details": this.getDetails() });

}

Outfit.prototype.isValid = function() {

  /*
   * Outfit.isValid
   * The outfit colors must be between 0 and 132
   */

  // An item disguise carries no colors to validate
  if(this.isItem()) {
    return true;
  }

  // Must be within these ranges
  return this.isValidDetail(this.getHead()) &&
         this.isValidDetail(this.getBody()) &&
         this.isValidDetail(this.getLegs()) &&
         this.isValidDetail(this.getFeet());

}

Outfit.prototype.isValidDetail = function(detail) {

  /*
   * Outfit.isValidDetail
   * Returns true if the detail is a valid integer
   */

  return detail >= 0 && detail < 133;

}

Outfit.prototype.toJSON = function() {

  /*
   * Outfit.toJSON
   * Serializes the outfit class to JSON to be stored in a database or file
   */

  return new Object({
    "id": this.id,
    "details": this.details
  });

}

export { Outfit };
