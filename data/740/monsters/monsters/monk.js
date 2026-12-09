import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Monk",
  "article": "a",
  "attack": 42,
  "fistFighting": 55,
  "defense": 52,
  "armor": 25,
  "health": 240,
  "healthMax": 240,
  "speed": 240,
  "outfit": {
    "id": 57
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 200,
  "corpse": 3058,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 20, 10, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "I will punish the sinners!",
        "A prayer to the almighty one."
      ],
      "yells": [
        "Repent Heretic!"
      ]
    },
    "spells": [{
      "id": SPELL.HEALING,
      "min": 10,
      "max": 40,
      "probability": 0.1667,
      "targetSelf": true
    }, {
      "id": SPELL.HASTE,
      "probability": 0.1,
      "targetSelf": true,
      "properties": {
        "strength": 55,
        "duration": 2000
      }
    }]
  },
  "loot": [
    {
      "id": 2193,
      "percentage": 0.1
    },
    {
      "id": 1987,
      "percentage": 13
    },
    {
      "id": 2689,
      "percentage": 20
    },
    {
      "id": 2015,
      "percentage": 9
    },
    {
      "id": 2148,
      "percentage": 15,
      "min": 1,
      "max": 18
    },
    {
      "id": 2467,
      "percentage": 5.5
    },
    {
      "id": 2177,
      "percentage": 1
    },
    {
      "id": 2044,
      "percentage": 10
    },
    {
      "id": 2166,
      "percentage": 0.1
    },
    {
      "id": 2642,
      "percentage": 8
    },
    {
      "id": 1949,
      "percentage": 20
    },
    {
      "id": 2401,
      "percentage": 11
    }
  ]
}
;
