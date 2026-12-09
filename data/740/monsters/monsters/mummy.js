import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Mummy",
  "article": "a",
  "attack": 32,
  "fistFighting": 50,
  "defense": 23,
  "armor": 14,
  "meleePoison": 65,
  "health": 240,
  "healthMax": 240,
  "speed": 150,
  "outfit": {
    "id": 65
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 150,
  "corpse": 2949,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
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
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "I will ssswallow your sssoul!",
        "Ahkahra exura belil mort!",
        "Yohag Sssetham!",
        "I will tassste life again!",
        "Mort ulhegh dakh visss.",
        "Flesssh to dussst!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 5,
      "max": 35,
      "probability": 0.1429
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.0769,
      "properties": {
        "strength": 80,
        "duration": 10000
      }
    }]
  },
  "loot": [
    {
      "id": 2144,
      "percentage": 1
    },
    {
      "id": 2529,
      "percentage": 0.2
    },
    {
      "id": 2124,
      "percentage": 1.5
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 80
    },
    {
      "id": 2162,
      "percentage": 16
    },
    {
      "id": 2411,
      "percentage": 2.5
    },
    {
      "id": 2406,
      "percentage": 8
    },
    {
      "id": 2170,
      "percentage": 0.1
    },
    {
      "id": 2134,
      "percentage": 4
    },
    {
      "id": 2161,
      "percentage": 5
    }
  ]
}
;
