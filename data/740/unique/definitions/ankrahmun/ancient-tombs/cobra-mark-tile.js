import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";
import { Player } from "#player/player.js";

export default function onEnter(trigger, creature) {

  /*
   * onEnter
   * Brands a visitor with the mark of the cobra for ten seconds; it answers to nobody, so it is
   * applied directly with no source rather than through combat
   */

  // Five poison-like bites, two seconds apart, so the mark gnaws for ten seconds before it fades
  const MARK_TICKS = 5;
  const MARK_INTERVAL = 2000;

  if(!(creature instanceof Player)) {
    return false;
  }

  creature.addCondition(new Condition(CONST.CONDITION.MARK_OF_THE_COBRA, MARK_TICKS, MARK_INTERVAL));

  return true;

}
