import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Dwarf",
  "article": "a",
  "attack": 14,
  "fistFighting": 23,
  "defense": 14,
  "armor": 8,
  "health": 90,
  "healthMax": 90,
  "speed": 170,
  "outfit": {
    "id": 69
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 45,
  "corpse": 2960,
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
        "Hail Durin!"
      ]
    }
  },
  "loot": [
    {
      "id": 2386,
      "percentage": 15
    },
    {
      "id": 2530,
      "percentage": 10
    },
    {
      "id": 2213,
      "percentage": 0.1
    },
    {
      "id": 2148,
      "percentage": 45,
      "min": 1,
      "max": 8
    },
    {
      "id": 2388,
      "percentage": 25
    },
    {
      "id": 2649,
      "percentage": 10
    },
    {
      "id": 2597,
      "percentage": 8
    },
    {
      "id": 2553,
      "percentage": 10
    },
    {
      "id": 2484,
      "percentage": 8
    },
    {
      "id": 2787,
      "percentage": 50
    }
  ]
}
;
