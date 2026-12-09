import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Cobra",
  "article": "a",
  "attack": 15,
  "fistFighting": 23,
  "defense": 6,
  "armor": 1,
  "meleePoison": 100,
  "health": 65,
  "healthMax": 65,
  "speed": 120,
  "outfit": {
    "id": 81
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 30,
  "corpse": 3007,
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
        "Zzzzzz"
      ]
    },
    "spells": [{
      "id": SPELL.POISON_CONDITION,
      "range": 5,
      "min": 16,
      "max": 16,
      "probability": 0.25
    }]
  },
  "loot": []
}
;
