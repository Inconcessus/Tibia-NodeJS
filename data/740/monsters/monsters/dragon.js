import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Dragon",
  "article": "a",
  "attack": 42,
  "fistFighting": 55,
  "defense": 38,
  "armor": 25,
  "health": 1000,
  "healthMax": 1000,
  "speed": 170,
  "outfit": {
    "id": 34
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 700,
  "corpse": 2844,
  "canSeeInvisibility": true,
  "pushCreatures": true,
  "isPushable": false,
  "ignoreBlockPathfind": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "fleeAtHealth": 300,
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 10, 10, 10]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [],
      "yells": [
        "GROOAAARRR",
        "FCHHHHH"
      ]
    },
    "spells": [{
      "id": SPELL.FIREBALL,
      "range": 7,
      "min": 25,
      "max": 80,
      "probability": 0.1429,
      "properties": { "size": 3 }
    }, {
      "id": SPELL.FIRE_WAVE,
      "range": 8,
      "min": 30,
      "max": 130,
      "probability": 0.1111
    }, {
      "id": SPELL.HEALING,
      "min": 11,
      "max": 45,
      "probability": 0.125,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 2413,
      "percentage": 2
    },
    {
      "id": 2546,
      "percentage": 8,
      "min": 1,
      "max": 10
    },
    {
      "id": 2455,
      "percentage": 10
    },
    {
      "id": 2387,
      "percentage": 1
    },
    {
      "id": 2672,
      "percentage": 45,
      "min": 1,
      "max": 3
    },
    {
      "id": 2434,
      "percentage": 0.5
    },
    {
      "id": 2516,
      "percentage": 0.3
    },
    {
      "id": 2148,
      "percentage": 80,
      "min": 1,
      "max": 45
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 60
    },
    {
      "id": 2177,
      "percentage": 0.1
    },
    {
      "id": 2397,
      "percentage": 4
    },
    {
      "id": 2398,
      "percentage": 20
    },
    {
      "id": 2647,
      "percentage": 2
    },
    {
      "id": 2409,
      "percentage": 0.5
    },
    {
      "id": 2406,
      "percentage": 25
    },
    {
      "id": 2145,
      "percentage": 0.4
    },
    {
      "id": 2457,
      "percentage": 3
    },
    {
      "id": 2509,
      "percentage": 15
    },
    {
      "id": 2187,
      "percentage": 1
    }
  ]
}
;
