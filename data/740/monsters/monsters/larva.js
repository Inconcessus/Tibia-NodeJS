import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Larva",
  "article": "a",
  "attack": 20,
  "fistFighting": 30,
  "defense": 11,
  "armor": 5,
  "meleePoison": 15,
  "health": 70,
  "healthMax": 70,
  "speed": 124,
  "outfit": {
    "id": 82
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 44,
  "corpse": 3010,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2148,
      "percentage": 35,
      "min": 1,
      "max": 10
    },
    {
      "id": 2666,
      "percentage": 30
    }
  ]
}
;
