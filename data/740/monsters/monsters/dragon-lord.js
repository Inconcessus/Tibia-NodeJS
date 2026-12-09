import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Dragon Lord",
  "article": "a",
  "attack": 55,
  "fistFighting": 65,
  "defense": 48,
  "armor": 32,
  "health": 1900,
  "healthMax": 1900,
  "speed": 200,
  "outfit": {
    "id": 39
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 2100,
  "corpse": 2881,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "ignoreBlockPathfind": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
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
        "ZCHHHHH",
        "YOU WILL BURN!"
      ]
    },
    "spells": [{
      "id": SPELL.FIREBALL,
      "range": 7,
      "min": 30,
      "max": 150,
      "probability": 0.1667,
      "properties": { "size": 3 }
    }, {
      "id": SPELL.FIRE_FIELD,
      "range": 7,
      "probability": 0.1429,
      "properties": { "size": 3 }
    }, {
      "id": SPELL.FIRE_WAVE,
      "range": 8,
      "min": 50,
      "max": 200,
      "probability": 0.1667
    }, {
      "id": SPELL.HEALING,
      "min": 18,
      "max": 75,
      "probability": 0.25,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 1976,
      "percentage": 9
    },
    {
      "id": 2672,
      "percentage": 60,
      "min": 1,
      "max": 5
    },
    {
      "id": 2492,
      "percentage": 0.1
    },
    {
      "id": 2167,
      "percentage": 5
    },
    {
      "id": 2392,
      "percentage": 0.3
    },
    {
      "id": 2148,
      "percentage": 80,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 60,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 50
    },
    {
      "id": 2033,
      "percentage": 3
    },
    {
      "id": 2796,
      "percentage": 12
    },
    {
      "id": 2177,
      "percentage": 0.6
    },
    {
      "id": 2547,
      "percentage": 6
    },
    {
      "id": 2498,
      "percentage": 0.2
    },
    {
      "id": 2146,
      "percentage": 5
    },
    {
      "id": 2479,
      "percentage": 0.4
    },
    {
      "id": 2528,
      "percentage": 0.3
    }
  ]
}
;
