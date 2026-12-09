import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Rotworm",
  "article": "a",
  "attack": 18,
  "fistFighting": 26,
  "defense": 11,
  "armor": 8,
  "health": 65,
  "healthMax": 65,
  "speed": 116,
  "outfit": {
    "id": 26
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 40,
  "corpse": 2824,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2530,
      "percentage": 1
    },
    {
      "id": 2148,
      "percentage": 60,
      "min": 1,
      "max": 8
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 12
    },
    {
      "id": 2671,
      "percentage": 20
    },
    {
      "id": 2412,
      "percentage": 0.3
    },
    {
      "id": 2480,
      "percentage": 1.5
    },
    {
      "id": 2398,
      "percentage": 4.5
    },
    {
      "id": 2666,
      "percentage": 20
    },
    {
      "id": 2376,
      "percentage": 3
    }
  ]
}
;
