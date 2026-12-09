import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Dwarf Guard",
  "article": "a",
  "attack": 39,
  "fistFighting": 55,
  "defense": 37,
  "armor": 15,
  "health": 245,
  "healthMax": 245,
  "speed": 206,
  "outfit": {
    "id": 70
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 165,
  "corpse": 2983,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 20, 10]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Hail Durin!"
      ]
    }
  },
  "loot": [
    {
      "id": 2208,
      "percentage": 0.2
    },
    {
      "id": 2417,
      "percentage": 4
    },
    {
      "id": 2513,
      "percentage": 7.5
    },
    {
      "id": 2387,
      "percentage": 0.6
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 30
    },
    {
      "id": 2643,
      "percentage": 40
    },
    {
      "id": 2483,
      "percentage": 10
    },
    {
      "id": 2150,
      "percentage": 0.1
    },
    {
      "id": 2457,
      "percentage": 2
    },
    {
      "id": 2787,
      "percentage": 55,
      "min": 1,
      "max": 2
    }
  ]
}
;
