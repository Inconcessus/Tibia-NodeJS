import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

// A hidden trap springs into its exposed counterpart the first time it is stepped on
const springs = new Map([
  [1510, 1511],
  [1512, 1513]
]);

// An exposed trap wounds everyone who steps on it afterwards
const exposed = new Set([1511, 1513]);

function wound(creature) {

  /*
   * wound
   * Bleeds whoever stepped on the trap: a trap answers to nobody and so carries no source
   */

  const BLEED_TICKS = 10;
  const BLEED_INTERVAL = 1000;

  let condition = new Condition(CONST.CONDITION.BLEED, BLEED_TICKS, BLEED_INTERVAL);

  return gameServer.world.combatHandler.applyFieldCondition(null, creature, condition);

}

export default function onEnter(trigger, creature) {

  /*
   * onEnter
   * Springs the trap lying on a tile that is configured to trigger when it is stepped on
   */

  for(let item of trigger.getItems()) {

    let id = item.getId();

    if(springs.has(id)) {
      item.transform(springs.get(id));
      return wound(creature);
    }

    if(exposed.has(id)) {
      return wound(creature);
    }

  }

  return false;

}
