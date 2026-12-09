import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Stone Golem",
  "article": "a",
  "attack": 38,
  "fistFighting": 52,
  "defense": 25,
  "armor": 30,
  "health": 270,
  "healthMax": 270,
  "speed": 180,
  "outfit": {
    "id": 67
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 160,
  "corpse": 2952,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": false,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.FIRE, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2395,
      "percentage": 1.5
    },
    {
      "id": 2124,
      "percentage": 0.2
    },
    {
      "id": 2148,
      "percentage": 16,
      "min": 1,
      "max": 15
    },
    {
      "id": 2166,
      "percentage": 5
    },
    {
      "id": 2156,
      "percentage": 0.1
    },
    {
      "id": 2483,
      "percentage": 5
    },
    {
      "id": 1294,
      "percentage": 13,
      "min": 1,
      "max": 4
    },
    {
      "id": 2509,
      "percentage": 7
    },
    {
      "id": 2050,
      "percentage": 5.5
    }
  ]
}
;
