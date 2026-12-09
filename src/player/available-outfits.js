const AvailableOutfits = function(player, outfits) {

  /*
   * Class AvailableOutfits
   * Container for the outfits that a player is allowed to wear
   */

  this.player = player;

  // Outfits that were learned in the world: these persist between sessions and are
  // the only state; the granted outfits are derived from the catalog when needed
  this.learned = new Set(outfits);

}

AvailableOutfits.prototype.getGrantedOutfits = function() {

  /*
   * AvailableOutfits.getGrantedOutfits
   * Returns the outfits that the catalog grants the player for its sex and premium status
   */

  let catalog = gameServer.database.getOutfitCatalog();

  return catalog.getGrantedOutfits(this.player);

}

AvailableOutfits.prototype.has = function(looktype) {

  /*
   * AvailableOutfits.has
   * Returns true if the player is allowed to wear an outfit
   */

  return this.learned.has(looktype) || this.getGrantedOutfits().has(looktype);

}

AvailableOutfits.prototype.add = function(looktype) {

  /*
   * AvailableOutfits.add
   * Learns a new outfit: returns false when the outfit does not exist or was already learned
   */

  // An outfit that is not in the catalog can never be learned
  if(!gameServer.database.getOutfitCatalog().has(looktype)) {
    return false;
  }

  if(this.learned.has(looktype)) {
    return false;
  }

  // Learned even when it is already granted: the grant is lost when premium lapses
  this.learned.add(looktype);

  return true;

}

AvailableOutfits.prototype.getOutfits = function() {

  /*
   * AvailableOutfits.getOutfits
   * Returns every outfit that is available to the player
   */

  return Array.from(this.getGrantedOutfits().union(this.learned));

}

AvailableOutfits.prototype.toJSON = function() {

  /*
   * AvailableOutfits.toJSON
   * Implements the JSON.Stringify interface: only the learned outfits are saved to disk
   */

  return Array.from(this.learned);

}

export { AvailableOutfits };
