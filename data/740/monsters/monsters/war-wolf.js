import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "War Wolf",
  "article": "a",
  "attack": 24,
  "fistFighting": 39,
  "defense": 16,
  "armor": 8,
  "health": 140,
  "healthMax": 140,
  "speed": 264,
  "outfit": {
    "id": 3
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 55,
  "corpse": 2969,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": false,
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
        "Grrrrrrr"
      ],
      "yells": [
        "Yoooohhuuuu!"
      ]
    }
  },
  "loot": [
    {
      "id": 2671,
      "percentage": 40,
      "min": 1,
      "max": 2
    },
    {
      "id": 2666,
      "percentage": 70,
      "min": 1,
      "max": 4
    }
  ]
}
;
