import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Orc",
  "article": "an",
  "attack": 13,
  "fistFighting": 22,
  "defense": 8,
  "armor": 4,
  "health": 70,
  "healthMax": 70,
  "speed": 150,
  "outfit": {
    "id": 5
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 25,
  "corpse": 2820,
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
        "Grak brrretz!",
        "Grow truk grrrrr.",
        "Prek tars, dekklep zurk."
      ]
    }
  },
  "loot": [
    {
      "id": 2386,
      "percentage": 8
    },
    {
      "id": 2148,
      "percentage": 85,
      "min": 1,
      "max": 8
    },
    {
      "id": 2666,
      "percentage": 20
    },
    {
      "id": 2385,
      "percentage": 6
    },
    {
      "id": 2484,
      "percentage": 12
    },
    {
      "id": 2482,
      "percentage": 9
    },
    {
      "id": 2526,
      "percentage": 10
    }
  ]
}
;
