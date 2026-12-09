import { Door } from "./door.js";
import { ExpertiseDoor } from "./door-expertise.js";
import { UnwantedDoor } from "./door-unwanted.js";
import { Item } from "./item.js";

const Key = function(id) {

  /*
   * Class Key
   * Wrapper for items that are keys and can open doors
   */

  // Inherit from container
  Item.call(this, id);

}

Key.prototype = Object.create(Item.prototype);
Key.prototype.constructor = Key;

Key.prototype.getLookText = function(adjacent, inLineOfSight) {

  /*
   * Key.getLookText
   * Default function when looking at a thing
   */
    
  let name = this.getName();
  let article = this.getArticle();
  let actionId = this.getActionId();
 
  if(actionId === null || !adjacent) {
    return `You see ${article} ${name}.`;
  }

  return `You see ${article} ${name} (#${actionId}).`;

} 

Key.prototype.getPacketCount = function() {

  /*
   * Key.getPacketCount
   * A key carries the number that opens the door where another item carries its count: only the
   * keyring shows it, and a key that opens nothing carries nothing
   */

  let actionId = this.getActionId();

  if(actionId === null) {
    return 0;
  }

  return actionId;

}

Key.prototype.handleUseWith = function(player, source, sourceIndex, target, targetIndex) {

  /*
   * Key.handleUseWith
   * Wrapper for keys that can be used to open doors
   */

  // Get the top element
  let thing = target.peekIndex(targetIndex);

  // Nothing there
  if(thing === null) {
    return;
  }

  // Not a door
  if(!(thing instanceof Door)) {
    return;
  }

  if(thing instanceof ExpertiseDoor || thing instanceof UnwantedDoor) {
    return player.sendCancelMessage("There is no keyhole.");
  }

  // Holding the key is not the only thing that decides whether the door may be worked at all
  let refusal = thing.getOperateRefusal(player);

  if(refusal !== null) {
    return player.sendCancelMessage(refusal);
  }

  // Already opened: close it
  if(thing.isOpened()) {
    return thing.handleUse(player);
  }

  // Confirm the action identifiers matches with the key
  if(this.getActionId() !== thing.getActionId()) {
    return player.sendCancelMessage("The key does not match.");  
  }

  // Request the door to be opened by the key
  thing.open();

}

export { Key };
