import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Snake",
  "article": "a",
  "attack": 5,
  "fistFighting": 11,
  "defense": 1,
  "armor": 0,
  "meleePoison": 20,
  "health": 15,
  "healthMax": 15,
  "speed": 120,
  "outfit": {
    "id": 28
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 10,
  "corpse": 2817,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Zzzzzzt"
      ]
    }
  },
  "loot": []
}
;
