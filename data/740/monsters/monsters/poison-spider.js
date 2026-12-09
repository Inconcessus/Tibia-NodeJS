import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Poison Spider",
  "article": "an",
  "attack": 12,
  "fistFighting": 25,
  "defense": 6,
  "armor": 2,
  "meleePoison": 30,
  "health": 26,
  "healthMax": 26,
  "speed": 160,
  "outfit": {
    "id": 36
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 22,
  "corpse": 2848,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "behaviour": {
    "fleeAtHealth": 6,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2148,
      "percentage": 25,
      "min": 1,
      "max": 4
    }
  ]
}
;
