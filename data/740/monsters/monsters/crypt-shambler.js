import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Crypt Shambler",
  "article": "a",
  "attack": 39,
  "fistFighting": 60,
  "defense": 25,
  "armor": 30,
  "health": 330,
  "healthMax": 330,
  "speed": 140,
  "outfit": {
    "id": 100
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 195,
  "corpse": 3028,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 4,
      "probabilities": [70, 0, 30, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Uhhhhhhh!",
        "Aaaaahhhh!",
        "Hoooohhh!",
        "Chhhhhhh!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 15,
      "max": 40,
      "probability": 0.125
    }]
  },
  "loot": [
    {
      "id": 2230,
      "percentage": 50
    },
    {
      "id": 2541,
      "percentage": 1
    },
    {
      "id": 2450,
      "percentage": 1
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 25
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 30
    },
    {
      "id": 2459,
      "percentage": 2
    },
    {
      "id": 2227,
      "percentage": 20
    },
    {
      "id": 2145,
      "percentage": 0.5
    },
    {
      "id": 2399,
      "percentage": 1,
      "min": 1,
      "max": 3
    },
    {
      "id": 2377,
      "percentage": 2
    }
  ]
}
;
