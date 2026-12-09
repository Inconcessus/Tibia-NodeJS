import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Wild Warrior",
  "article": "a",
  "attack": 16,
  "fistFighting": 46,
  "defense": 18,
  "armor": 9,
  "health": 135,
  "healthMax": 135,
  "speed": 190,
  "outfit": {
    "id": 131,
    "details": {
      "head": 38,
      "body": 38,
      "legs": 38,
      "feet": 38
    }
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 60,
  "corpse": 3058,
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
        "An enemy!",
        "Gimme your money!"
      ]
    },
    "spells": [{
      "id": SPELL.HASTE,
      "probability": 0.0588,
      "targetSelf": true,
      "properties": {
        "strength": 40,
        "duration": 2000
      }
    }]
  },
  "loot": [
    {
      "id": 2386,
      "percentage": 30
    },
    {
      "id": 2465,
      "percentage": 2.5
    },
    {
      "id": 2511,
      "percentage": 17
    },
    {
      "id": 2458,
      "percentage": 5
    },
    {
      "id": 2110,
      "percentage": 0.5
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 20
    },
    {
      "id": 2148,
      "percentage": 15,
      "min": 1,
      "max": 10
    },
    {
      "id": 2459,
      "percentage": 0.5
    },
    {
      "id": 2649,
      "percentage": 15
    },
    {
      "id": 2398,
      "percentage": 10
    },
    {
      "id": 2666,
      "percentage": 40
    },
    {
      "id": 2509,
      "percentage": 1
    },
    {
      "id": 2391,
      "percentage": 0.1
    }
  ]
}
;
