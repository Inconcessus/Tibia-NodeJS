import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Orc Warrior",
  "article": "an",
  "attack": 19,
  "fistFighting": 42,
  "defense": 14,
  "armor": 8,
  "health": 125,
  "healthMax": 125,
  "speed": 190,
  "outfit": {
    "id": 7
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 50,
  "corpse": 2862,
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
        "Grow truk grrrr.",
        "Trak grrrr brik.",
        "Alk!"
      ]
    }
  },
  "loot": [
    {
      "id": 2007,
      "percentage": 7
    },
    {
      "id": 2464,
      "percentage": 7.5
    },
    {
      "id": 2530,
      "percentage": 0.5
    },
    {
      "id": 2148,
      "percentage": 65,
      "min": 1,
      "max": 15
    },
    {
      "id": 2666,
      "percentage": 15
    },
    {
      "id": 2411,
      "percentage": 0.1
    },
    {
      "id": 2385,
      "percentage": 50
    },
    {
      "id": 2512,
      "percentage": 18
    }
  ]
}
;
