import CONST from "#const/constants.json" with { "type": "json" };
import { ROLES } from "../player/player.js";

import { Item } from "./item.js";
import { Tile } from "../world/tile.js";
import { Container } from "./container.js";
import { Equipment } from "./equipment.js";
import { Monster } from "../creatures/monster.js";
import { Player } from "../player/player.js";
import { NPC } from "../npc/npc.js";

const Rune = function(id) {

  /*
   * Class Rune
   * Wrapper for rune items that trigger a spell from the rune casting catalog when used on a tile
   */

  // Inherits from Item
  Item.call(this, id);

}

Rune.prototype = Object.create(Item.prototype);
Rune.prototype.constructor = Rune;

Rune.prototype.allowsDistanceUseWith = function() {

  /*
   * Rune.allowsDistanceUseWith
   * Runes are ranged independently of prototype actions
   */

  return true;

}

Rune.prototype.canCast = function(player, target, runeSpell) {

  /*
   * Rune.canCast
   * Returns true if the player can cast the rune
   */

  // Must be visible
  if(!gameServer.world.hasLineOfEffect(player, target)) {
    player.sendCancelMessage("You cannot reach this position");
    return false;
  }

  // An offensive run
  if(runeSpell.isOffensive()) {

    if(player.isInProtectionZone()) {
      player.sendCancelMessage("You may not use an aggressive rune from within a protection zone.");
      return false;
    }

    if(target instanceof Tile && target.isProtectionZone()) {
      player.sendCancelMessage("You may not use an aggressive rune towards a protection zone.");
      return false;
    }

  }

  // Runes and spoken spells share the same magic exhaust
  if(player.spellbook.isExhausted()) {
    player.sendCancelMessage("You are exhausted.");
    return false;
  }

  // Gods can do anything
  if(player.getRole() === ROLES.GOD) {
    return true;
  }

  // Gods bypass magic level requirements
  if(player.getMagicLevel() < runeSpell.getUseMagicLevel()) {
    player.sendCancelMessage("You do not have the required magic level to use this rune.");
    return false;
  }

  if(player.getMana() < runeSpell.getUseMana()) {
    player.sendCancelMessage("You do not have enough mana.");
    return false;
  }

  return true;

}

Rune.prototype.handleUseWith = function(player, source, sourceIndex, target, targetIndex) {

  /*
   * Rune.handleUseWith
   * Uses the rune on a target tile: delegates the cast to the spellbook of the player
   */

  let runeSpell = gameServer.database.getRune(this.getId());

  // The rune item is not registered in the rune casting catalog
  if(runeSpell === null) {
    return;
  }

  if(!this.canCast(player, target, runeSpell)) {
    return gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.POFF);
  }

  // The cast may fail (e.g., a required creature is missing)
  if(!runeSpell.cast(player, target, targetIndex)) {
    return gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.POFF);
  }

  // Successful rune casts exhaust offensive magic for two seconds and defensive magic for one
  player.spellbook.startExhaust(runeSpell);

  // Some runes (e.g. paralyze) spend mana to use, without training magic; a zero cost is ignored
  player.decreaseMana(player, runeSpell.getUseMana());

  // Consume one charge: the rune removes itself when the charges run out
  this.consumeCharge();

}

export { Rune };
