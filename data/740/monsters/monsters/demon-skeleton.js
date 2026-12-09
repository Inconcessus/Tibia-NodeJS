import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Demon Skeleton",
  "article": "a",
  "attack": 45,
  "fistFighting": 70,
  "defense": 35,
  "armor": 25,
  "health": 400,
  "healthMax": 400,
  "speed": 180,
  "outfit": {
    "id": 37
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 240,
  "corpse": 2809,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": false,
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
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 30, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 10,
      "max": 40,
      "probability": 0.1
    }]
  },
  "loot": [
    {
      "id": 2417,
      "percentage": 3
    },
    {
      "id": 2513,
      "percentage": 1
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 20
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 25
    },
    {
      "id": 2515,
      "percentage": 0.1
    },
    {
      "id": 2459,
      "percentage": 2
    },
    {
      "id": 2178,
      "percentage": 0.2
    },
    {
      "id": 2194,
      "percentage": 0.3
    },
    {
      "id": 2399,
      "percentage": 10,
      "min": 1,
      "max": 3
    },
    {
      "id": 2050,
      "percentage": 50
    }
  ]
}
;
