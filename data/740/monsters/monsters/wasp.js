import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Wasp",
  "article": "a",
  "attack": 12,
  "fistFighting": 23,
  "defense": 8,
  "armor": 4,
  "meleePoison": 25,
  "health": 35,
  "healthMax": 35,
  "speed": 320,
  "outfit": {
    "id": 44
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 24,
  "corpse": 2899,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 10,
      "probabilities": [60, 0, 0, 40]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Bsssssss"
      ]
    }
  },
  "loot": []
}
;
