import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Orc Berserker",
  "article": "a",
  "attack": 65,
  "fistFighting": 50,
  "defense": 12,
  "armor": 12,
  "health": 210,
  "healthMax": 210,
  "speed": 250,
  "outfit": {
    "id": 8
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 195,
  "corpse": 2864,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 10,
      "probabilities": [60, 40, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [],
      "yells": [
        "KRAK ORRRRRRK!"
      ]
    },
    "spells": [{
      "id": SPELL.HASTE,
      "probability": 0.0833,
      "targetSelf": true,
      "properties": {
        "strength": 50,
        "duration": 6000
      }
    }]
  },
  "loot": [
    {
      "id": 2378,
      "percentage": 6
    },
    {
      "id": 2464,
      "percentage": 10
    },
    {
      "id": 2458,
      "percentage": 11
    },
    {
      "id": 2148,
      "percentage": 55,
      "min": 1,
      "max": 12
    },
    {
      "id": 2381,
      "percentage": 7
    },
    {
      "id": 2671,
      "percentage": 17
    },
    {
      "id": 2044,
      "percentage": 8
    }
  ]
}
;
