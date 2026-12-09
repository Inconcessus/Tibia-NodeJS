import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Scorpion",
  "article": "a",
  "attack": 21,
  "fistFighting": 35,
  "defense": 5,
  "armor": 14,
  "meleePoison": 350,
  "health": 45,
  "healthMax": 45,
  "speed": 150,
  "outfit": {
    "id": 43
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 45,
  "corpse": 2897,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "behaviour": {
    "fleeAtHealth": 5,
    "targetStrategy": {
      "chance": 10,
      "probabilities": [60, 0, 0, 40]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": []
}
;
