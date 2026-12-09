import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Gazer",
  "article": "a",
  "attack": 9,
  "fistFighting": 25,
  "defense": 15,
  "armor": 4,
  "health": 120,
  "healthMax": 120,
  "speed": 140,
  "outfit": {
    "id": 109
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 90,
  "corpse": 3049,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Mommy!?",
        "Buuuuhaaaahhaaaaa!",
        "Me need mana!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 7,
      "min": 5,
      "max": 30,
      "probability": 0.1111
    }, {
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 5,
      "max": 10,
      "probability": 0.1429,
      "properties": { "effect": CONST.EFFECT.MAGIC.MAGIC_RED }
    }, {
      "id": SPELL.HASTE,
      "probability": 0.0909,
      "targetSelf": true,
      "properties": {
        "strength": 99,
        "duration": 4000
      }
    }]
  },
  "loot": [
    {
      "id": 2148,
      "percentage": 90,
      "min": 1,
      "max": 6
    },
    {
      "id": 2148,
      "percentage": 80,
      "min": 1,
      "max": 8
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 10
    },
    {
      "id": 2512,
      "percentage": 3
    }
  ]
}
;
