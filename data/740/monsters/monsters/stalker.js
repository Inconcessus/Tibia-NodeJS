import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Stalker",
  "article": "a",
  "attack": 30,
  "fistFighting": 40,
  "defense": 20,
  "armor": 14,
  "health": 120,
  "healthMax": 120,
  "speed": 240,
  "outfit": {
    "id": 128,
    "details": {
      "head": 97,
      "body": 116,
      "legs": 95,
      "feet": 95
    }
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 90,
  "corpse": 3058,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 10,
      "probabilities": [60, 0, 0, 40]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 5,
      "max": 25,
      "probability": 0.1667
    }, {
      "id": SPELL.INVISIBLE,
      "probability": 0.25,
      "targetSelf": true,
      "properties": { "duration": 30000 }
    }]
  },
  "loot": [
    {
      "id": 1988,
      "percentage": 4.5
    },
    {
      "id": 2260,
      "percentage": 9
    },
    {
      "id": 2478,
      "percentage": 3.5
    },
    {
      "id": 2511,
      "percentage": 5.5
    },
    {
      "id": 2148,
      "percentage": 13,
      "min": 1,
      "max": 8
    },
    {
      "id": 2412,
      "percentage": 6
    },
    {
      "id": 2649,
      "percentage": 10
    },
    {
      "id": 2425,
      "percentage": 1.2
    },
    {
      "id": 2410,
      "percentage": 11,
      "min": 1,
      "max": 2
    }
  ]
}
;
