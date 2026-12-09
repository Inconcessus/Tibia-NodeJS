import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Frost Troll",
  "article": "a",
  "attack": 11,
  "fistFighting": 19,
  "defense": 9,
  "armor": 7,
  "health": 55,
  "healthMax": 55,
  "speed": 140,
  "outfit": {
    "id": 53
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 23,
  "corpse": 2928,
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
        "Brrrr",
        "Broar!"
      ]
    }
  },
  "loot": [
    {
      "id": 2382,
      "percentage": 9
    },
    {
      "id": 2651,
      "percentage": 12
    },
    {
      "id": 2667,
      "percentage": 18
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 12
    },
    {
      "id": 2384,
      "percentage": 15
    },
    {
      "id": 2389,
      "percentage": 20
    },
    {
      "id": 2245,
      "percentage": 8
    },
    {
      "id": 2512,
      "percentage": 15
    }
  ]
}
;
