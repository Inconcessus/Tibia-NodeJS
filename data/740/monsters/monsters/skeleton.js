import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Skeleton",
  "article": "a",
  "attack": 14,
  "fistFighting": 18,
  "defense": 9,
  "armor": 2,
  "health": 50,
  "healthMax": 50,
  "speed": 154,
  "outfit": {
    "id": 33
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 35,
  "corpse": 2843,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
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
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 3,
      "max": 10,
      "probability": 0.0833
    }]
  },
  "loot": [
    {
      "id": 2230,
      "percentage": 50
    },
    {
      "id": 2511,
      "percentage": 12
    },
    {
      "id": 2148,
      "percentage": 45,
      "min": 1,
      "max": 10
    },
    {
      "id": 2388,
      "percentage": 25
    },
    {
      "id": 2398,
      "percentage": 20
    },
    {
      "id": 2376,
      "percentage": 2
    },
    {
      "id": 2050,
      "percentage": 50
    },
    {
      "id": 2473,
      "percentage": 8
    }
  ]
}
;
