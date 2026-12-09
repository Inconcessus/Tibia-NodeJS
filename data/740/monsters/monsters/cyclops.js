import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Cyclops",
  "article": "a",
  "attack": 30,
  "fistFighting": 50,
  "defense": 24,
  "armor": 17,
  "health": 260,
  "healthMax": 260,
  "speed": 190,
  "outfit": {
    "id": 22
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 150,
  "corpse": 2808,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": false,
  "isPushable": false,
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 30, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Il lorstok human!",
        "Toks utat.",
        "Human, uh whil dyh!",
        "Youh ah trak!",
        "Let da mashing begin!"
      ]
    }
  },
  "loot": [
    {
      "id": 2513,
      "percentage": 1.5
    },
    {
      "id": 2209,
      "percentage": 0.1
    },
    {
      "id": 2490,
      "percentage": 0.2
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 10
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 20
    },
    {
      "id": 2381,
      "percentage": 0.7
    },
    {
      "id": 2671,
      "percentage": 20,
      "min": 1,
      "max": 2
    },
    {
      "id": 2666,
      "percentage": 50
    },
    {
      "id": 2510,
      "percentage": 2
    },
    {
      "id": 2406,
      "percentage": 8
    },
    {
      "id": 2129,
      "percentage": 0.2
    }
  ]
}
;
