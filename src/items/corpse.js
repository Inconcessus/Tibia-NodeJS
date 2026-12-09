import { Container } from "./container.js";
import { MonsterLoot } from "../creatures/monster-loot.js";

const Corpse = function(id, size) {

  /*
   * Class Corpse
   * Wrapper for monster corpses that contain loot
   */

  // Inherits from container
  Container.call(this, id, size);

}

Corpse.prototype = Object.create(Container.prototype);
Corpse.prototype.constructor = Corpse;

Corpse.prototype.addLoot = function(loots) {

  /*
   * Corpse.addLoot
   * Adds a list of possible loot to the corpse
   */

  this.addLootTo(this, loots);

}

Corpse.prototype.addLootTo = function(container, loots) {

  /*
   * Corpse.addLootTo
   * Rolls a list of loot entries into a container and recurses into the loot they carry inside
   */

  // A loot table lists candidates and may be longer than the container: what is rolled rarely is
  for(let loot of loots) {

    if(container.isFull()) {
      return;
    }

    loot = new MonsterLoot(loot);

    // Check the probability
    if(!loot.roll()) {
      continue;
    }

    // Create the thing
    let thing = gameServer.database.createThing(loot.getId());

    if(thing === null) {
      continue;
    }

    // Not possible
    if(!thing.isPickupable()) {
      continue;
    }

    // Set the random between minimum and maximum
    if(loot.hasCount() && thing.isStackable()) {
      thing.setCount(loot.rollCount());
    }

    // Fill the thing before adding it: loot inside anything but a container is dropped
    if(loot.hasInside() && thing instanceof Container) {

      this.addLootTo(thing, loot.getInside());

      // The container carries loot but none of it was rolled: it does not drop empty
      if(thing.isEmpty()) {
        continue;
      }

    }

    // Push the loot to the container
    container.internalPushThing(thing);

  }

}

Corpse.prototype.toJSON = function() {

  /*
   * Corpse.toJSON
   * Serializes the corpse and its properties
   */

  return new Object({
    "id": this.id,
    "duration": this.getRemainingDuration(),
    "items": this.items
  });

}

export { Corpse };
