import { OUTFITS } from "#data/outfits/outfits.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { ROLES } from "./player.js";

const OutfitCatalog = function() {

  /*
   * Class OutfitCatalog
   * Wraps the outfit definitions and answers which outfits exist and who may wear them
   */

  // A map of looktype -> definition
  this.outfits = OUTFITS;

}

OutfitCatalog.prototype.getOutfits = function() {

  /*
   * OutfitCatalog.getOutfits
   * Returns the map of looktype -> definition with every outfit in the catalog
   */

  return this.outfits;

}

OutfitCatalog.prototype.has = function(looktype) {

  /*
   * OutfitCatalog.has
   * Returns true if an outfit with a particular looktype exists
   */

  return this.getOutfits().has(looktype);

}

OutfitCatalog.prototype.getDefinition = function(looktype) {

  /*
   * OutfitCatalog.getDefinition
   * Returns the definition of an outfit or null if it does not exist
   */

  if(!this.has(looktype)) {
    return null;
  }

  return this.getOutfits().get(looktype);

}

OutfitCatalog.prototype.getName = function(looktype) {

  /*
   * OutfitCatalog.getName
   * Returns the name of an outfit or null if it does not exist
   */

  let definition = this.getDefinition(looktype);

  if(definition === null) {
    return null;
  }

  return definition.name;

}

OutfitCatalog.prototype.isPremium = function(looktype) {

  /*
   * OutfitCatalog.isPremium
   * Returns true if an outfit requires premium: an outfit that does not exist is never free
   */

  let definition = this.getDefinition(looktype);

  if(definition === null) {
    return true;
  }

  return definition.premium;

}

OutfitCatalog.prototype.getGrantedOutfits = function(player) {

  /*
   * OutfitCatalog.getGrantedOutfits
   * Returns the set of looktypes that a player is granted by its sex and premium status
   */

  // The sex of the player decides which outfit sexes are granted to it
  let sexes = player.getSex().getOutfitSexes();
  let outfits = new Set();

  for(let [ looktype, definition ] of this.getOutfits()) {

    // Outfits that are not granted can only be learned in the world
    if(!definition.granted) {
      continue;
    }

    if(!sexes.includes(definition.sex)) {
      continue;
    }

    // Premium outfits are only granted to premium accounts
    if(definition.premium && !player.isPremium()) {
      continue;
    }

    outfits.add(looktype);

  }

  // Add gamemaster outfit too
  if(player.getRole() >= ROLES.GAMEMASTER) {
    outfits.add(LOOKTYPES.OTHER.GAMEMASTER);
  }

  if(player.getRole() === ROLES.GOD) {
    outfits.add(LOOKTYPES.OTHER.ELF);
    outfits.add(LOOKTYPES.OTHER.DWARF);
  }

  return outfits;

}

export { OutfitCatalog };
