import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Ghost",
  "article": "a",
  "attack": 28,
  "fistFighting": 45,
  "defense": 20,
  "armor": 10,
  "health": 150,
  "healthMax": 150,
  "speed": 160,
  "outfit": {
    "id": 48
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 120,
  "corpse": 2913,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.PHYSICAL, 0.0 ],
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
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
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Huh!",
        "Shhhhhh",
        "Buuuuuh"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 10,
      "max": 35,
      "probability": 0.1429
    }]
  },
  "loot": [
    {
      "id": 2532,
      "percentage": 0.8
    },
    {
      "id": 1977,
      "percentage": 1.5
    },
    {
      "id": 2654,
      "percentage": 9
    },
    {
      "id": 2404,
      "percentage": 7
    },
    {
      "id": 2394,
      "percentage": 11
    },
    {
      "id": 2642,
      "percentage": 20
    },
    {
      "id": 2804,
      "percentage": 15
    },
    {
      "id": 2165,
      "percentage": 0.2
    }
  ]
}
;
