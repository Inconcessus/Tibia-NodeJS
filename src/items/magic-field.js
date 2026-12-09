import CONST from "#const/constants.json" with { "type": "json" };

import { FIELDS } from "#data/items/identifiers.js";
import { Item } from "./item.js";
import { DAMAGE } from "../combat/damage.js";

const MagicField = function(id) {

  /*
   * Class MagicField
   * Item on a tile that applies a condition to the creatures standing on it
   */

  // Inherits from Item
  Item.call(this, id);

  // The creature that created the field, kept by identifier so a departed source resolves to nobody
  this.sourceId = null;

}

MagicField.prototype = Object.create(Item.prototype);
MagicField.prototype.constructor = MagicField;

MagicField.prototype.setSource = function(source) {

  /*
   * MagicField.setSource
   * Records which creature created the field
   */

  if(source === null) {
    return this.sourceId = null;
  }

  this.sourceId = source.getId();

}

MagicField.prototype.getSource = function() {

  /*
   * MagicField.getSource
   * Returns the creature that created the field, or null when it was environmental or the creator is gone
   */

  if(this.sourceId === null) {
    return null;
  }

  return gameServer.world.creatureHandler.getCreatureFromId(this.sourceId);

}

MagicField.prototype.applyTo = function(creature) {

  /*
   * MagicField.applyTo
   * Applies a fresh field condition to one creature through the shared combat rules
   */

  // A small fire only flickers against whoever steps into it
  if(this.isHarmless()) {
    gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.BLOCKHIT);
    return false;
  }

  // Harmless field variants affect monsters but never players
  if(creature.getType() === CONST.TYPES.PLAYER && !this.isPvPField()) {
    return false;
  }

  let condition = this.getCondition();

  if(condition === null) {
    return false;
  }

  return gameServer.world.combatHandler.applyFieldCondition(this.getSource(), creature, condition);

}

MagicField.prototype.carryDecayState = function(thing) {

  /*
   * MagicField.carryDecayState
   * A decaying field keeps the identity of the creature that created it
   */

  if(!(thing instanceof MagicField)) {
    return;
  }

  thing.sourceId = this.sourceId;

}

MagicField.prototype.getDamageType = function() {

  /*
   * MagicField.getDamageType
   * Returns the damage type the field inflicts
   */

  switch(this.getAttribute("field")) {
    case "fire": return DAMAGE.FIRE;
    case "sear": return DAMAGE.FIRE;
    case "energy": return DAMAGE.ENERGY;
    case "poison": return DAMAGE.POISON;
    default: return null;
  }

}

MagicField.prototype.isReplaceable = function() {

  /*
   * MagicField.isReplaceable
   * Returns false for a permanent field that a freshly laid one must not overwrite
   */

  return this.getAttribute("replaceable") !== false;

}

MagicField.prototype.isHarmless = function() {

  /*
   * MagicField.isHarmless
   * Returns true for a small fire that burns nobody and so is walked through freely
   */

  return [ FIELDS.FIRE_SMALL, FIELDS.FIRE_PERMANENT_SMALL ].includes(this.id);

}

MagicField.prototype.isPvPField = function() {

  /*
   * MagicField.isPvPField
   * Returns true if the field also harms players and not only monsters
   */

  // Safe field variants only harm monsters
  return ![
    FIELDS.SAFE_FIRE,
    FIELDS.SAFE_FIRE_MEDIUM,
    FIELDS.SAFE_FIRE_SMALL,
    FIELDS.SAFE_POISON,
    FIELDS.SAFE_ENERGY
  ].includes(this.id);

}

export { MagicField };
