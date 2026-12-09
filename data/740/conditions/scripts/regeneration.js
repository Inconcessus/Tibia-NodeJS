import CONFIG from "#config" with { "type": "json" };

export const tick = function(creature) {

  /*
   * tick
   * Regeneration tick is implemented as a condition
   */

  let healthGain = this.getProperty("healthGain");
  let manaGain = this.getProperty("manaGain");

  if(!creature.isFullHealth()) {
    creature.increaseHealth(creature, healthGain);
  }

  if(!creature.isFullMana()) {
    creature.increaseMana(creature, manaGain);
  }

}
