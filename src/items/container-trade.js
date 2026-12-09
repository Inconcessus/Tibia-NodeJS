import CONST from "#const/constants.json" with { "type": "json" };
import { CONTAINERS } from "#data/items/identifiers.js";
import { Container } from "./container.js";
import { Readable } from "./readable.js";

import { TradeAcceptPacket, ContainerPacket, ContainerWeightPacket } from "../network/protocol.js";

const TradeContainer = function(player, items) {

  /*
   * Class TradeContainer
   * Container for the player tradebox that can contain items to be traded
   */

  // Inherits from container with a specific id and size
  Container.call(this, CONTAINERS.TRADE, 10);

  // The owner
  this.player = player;

  // Add existing items to the tradebox
  for(let item of items) {
    this.internalPushThing(gameServer.database.fromJSON(item));
  }

}

TradeContainer.prototype = Object.create(Container.prototype);
TradeContainer.prototype.constructor = TradeContainer;

TradeContainer.prototype.getPlayer = function() {

  /*
   * TradeContainer.getPlayer
   * Returns the owner of the tradebox
   */

  return this.player;

}

TradeContainer.prototype.getContainerId = function() {

  /*
   * TradeContainer.getContainerId
   * Returns hardcoded container id for depots
   */

  return CONST.CONTAINER.TRADE;

}

TradeContainer.prototype.getWeight = function() {

  /*
   * TradeContainer.getWeight
   * Returns the weight of the keyring (it has no self weight)
   */

  let total = 0;

  // Recursive counting of children
  for(let item of this.getItems()) {
    total = total + item.getWeight();
  }

  return total;

}

TradeContainer.prototype.refresh = function() {
 
  /*
   * TradeContainer.refresh
   * Public function to registed to inform spectators
   */
  
  this.informSpectators();

} 

TradeContainer.prototype.getOfferbox = function() {

  /*
   * TradeContainer.getOfferbox
   * Returns the tradebox as an offerbox by modifying the container Id
   */

  let offerbox = Object.create(this);

  // Overwrite
  offerbox.getContainerId = function() {
    return CONST.CONTAINER.OFFER;
  };

  return offerbox;

}

TradeContainer.prototype.informSpectators = function() {

  /*
   * TradeContainer.informSpectators
   * Broadcasts a packet to all observers of the container
   */
  
  // Trade containers are carried: write capcity to parent
  this.player.writeCapacity();

  // Inform all spectators
  for(let spectator of this.getSpectators()) {

    if(spectator === this.getPlayer()) {
      spectator.write(new ContainerPacket(this));
    } else {
      spectator.write(new ContainerPacket(this.getOfferbox()));
    }

  }

  // Flag trade as dirty
  gameServer.world.tradeSystem.flagTrade(this.getPlayer());

}

TradeContainer.prototype.writeWeight = function() {

  /*
   * TradeContainer.writeWeight
   * Sends the updated weight using the right view for each spectator (tradebox for the owner, offerbox for the other party) and dirties the trade
   */

  for(let spectator of this.getSpectators()) {

    if(spectator === this.getPlayer()) {
      spectator.write(new ContainerWeightPacket(this));
    } else {
      spectator.write(new ContainerWeightPacket(this.getOfferbox()));
    }

  }

  // A change to an offered container invalidates the acceptance
  gameServer.world.tradeSystem.flagTrade(this.getPlayer());

}

TradeContainer.prototype.cleanup = function() {

  /*
   * TradeContainer.cleanup 
   * Called when a container is e.g., destroyed in water or serialized
   */ 
    
  // Clean up all the spectators
  for(let spectator of this.getSpectators()) {
    this.closeSpectator(spectator);
  }
    
  // Recursive cleanup for all items inside the container
  for(let item of this.getItems()) {
    item.cleanup();
  }

}

TradeContainer.prototype.drop = function() {

  /*
   * TradeContainer.drop
   * Drops spectators
   */

  for(let spectator of this.getSpectators()) {
    this.closeSpectator(spectator);
  }

}

TradeContainer.prototype.closeSpectator = function(spectator) {

  /*
   * TradeContainer.closeSpectator
   * Closes the tradebox for a spectator
   */

  // If not owner it refers to a different special container
  if(spectator === this.getPlayer()) {
    return;
  }

  // Close the offerbox
  spectator.containerManager.closeContainer(this.getOfferbox());

  for(let item of this.getItems()) {
    if(item instanceof Container || item instanceof Readable) {
      item.closeSpectator(spectator);
    }
  }

}

TradeContainer.prototype.toJSON = function() {

  /*
   * TradeContainer.toJSON
   * Serializes the items of the depot to an array
   */

  return this.getItems();

}

export { TradeContainer };
