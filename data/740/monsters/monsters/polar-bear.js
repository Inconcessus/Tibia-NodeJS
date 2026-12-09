import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Polar Bear",
  "article": "a",
  "attack": 18,
  "fistFighting": 19,
  "defense": 10,
  "armor": 7,
  "health": 85,
  "healthMax": 85,
  "speed": 156,
  "outfit": {
    "id": 42
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 28,
  "corpse": 2893,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 15,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Grrrrrr"
      ],
      "yells": [
        "GROARRR!"
      ]
    }
  },
  "loot": [
    {
      "id": 2671,
      "percentage": 50,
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
