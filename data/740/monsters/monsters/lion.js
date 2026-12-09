import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Lion",
  "article": "a",
  "attack": 20,
  "fistFighting": 32,
  "defense": 13,
  "armor": 6,
  "health": 80,
  "healthMax": 80,
  "speed": 190,
  "outfit": {
    "id": 41
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 30,
  "corpse": 2889,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 10,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Groarrr!"
      ]
    }
  },
  "loot": [
    {
      "id": 2671,
      "percentage": 20,
      "min": 1,
      "max": 2
    },
    {
      "id": 2666,
      "percentage": 45,
      "min": 1,
      "max": 3
    }
  ]
}
;
