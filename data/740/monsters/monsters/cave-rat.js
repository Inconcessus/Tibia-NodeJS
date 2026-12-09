import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Cave Rat",
  "article": "a",
  "attack": 8,
  "fistFighting": 18,
  "defense": 4,
  "armor": 1,
  "health": 30,
  "healthMax": 30,
  "speed": 150,
  "outfit": {
    "id": 56
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 10,
  "corpse": 2813,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 3,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Meeeeep!",
        "Meep!"
      ]
    }
  },
  "loot": [
    {
      "id": 2696,
      "percentage": 30
    },
    {
      "id": 2687,
      "percentage": 1
    },
    {
      "id": 2148,
      "percentage": 85,
      "min": 1,
      "max": 2
    }
  ]
}
;
