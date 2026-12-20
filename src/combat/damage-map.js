import CONFIG from "#config" with { "type": "json" };

import { DamageMapEntry } from "./damage-map-entry.js";

const DamageMap = function(monster) {

  /*
   * Class DamageMap
   * Contains and records the damage caused to a creature
   */

  this.monster = monster;

  // Map of all creatures that damaged this
  this.creatureMap = new Map();

}

DamageMap.prototype.update = function(creature, amount) {

  /*
   * DamageMap.update
   * Adds incoming damage from an creature to the damage map
   */

  if(amount === 0) {
    return;
  }

  if(creature === null) {
    return;
  }

  // A summon contributes damage as its root owner
  creature = gameServer.world.combatHandler.getController(creature);

  if(creature === null) {
    return;
  }

  // Not existing yet
  if(!this.creatureMap.has(creature.getId())) {
    this.creatureMap.set(creature.getId(), new DamageMapEntry());
  }

  // Add to the existing amount
  this.creatureMap.get(creature.getId()).addDamage(amount);

}

DamageMap.prototype.getTotalDamage = function() {

  /*
   * DamageMap.getTotalDamage
   * Returns the total damage recorded against the monster from every source
   */

  let total = 0;

  for(let entry of this.creatureMap.values()) {
    total = total + entry.getDamage();
  }

  return total;

}

DamageMap.prototype.distributeExperience = function() {

  /*
   * DamageMap.distributeExperience
   * Distributes the experience over all players in the damage map
   */

  let experience = this.monster.getExperience();

  // Divide by the damage actually dealt, floored at max health: a self-healing monster takes more than
  // its max health to kill, so dividing by max health alone would pay out more experience than it is worth
  let total = Math.max(this.monster.getHealthMax(), this.getTotalDamage());

  if(experience === 0 || total === 0) {
    return;
  }

  let remainder = 0;

  for(let [ cid, entry ] of this.creatureMap) {

    let creature = gameServer.world.creatureHandler.getCreatureFromId(cid);

    if(creature === null) {
      continue;
    }

    let numerator = (experience * entry.getDamage()) + remainder;
    let share = Math.floor(numerator / total);
    remainder = numerator % total;

    if(share > 0) {
      creature.addExperience(CONFIG.WORLD.EXPERIENCE_RATE * share, this.monster);
    }

  }

}

DamageMap.prototype.getAggroTarget = function(players) {

  /*
   * DamageMap.getAggroTarget
   * Get the target based on the aggro amount of all creatures in the map
   */

  return players.sort((a, b) => this.getAggro(b) - this.getAggro(a));

}

DamageMap.prototype.getAggro = function(creature) {

  /*
   * DamageMap.getAggro
   * Returns the aggro of a creature (0 if not existing)
   */

  // Determinstic minimum based on creature / player pair
  if(!this.creatureMap.has(creature.getId())) {
    return (((this.monster.getId() * 2654435761) ^ (creature.getId() * 1597334677)) >>> 0) / 0xFFFFFFFF;
  }

  return this.creatureMap.get(creature.getId()).getAggro();

}

export { DamageMap };
