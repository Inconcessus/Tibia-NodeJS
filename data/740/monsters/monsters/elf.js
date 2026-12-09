import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Elf",
  "article": "an",
  "attack": 12,
  "fistFighting": 20,
  "defense": 12,
  "armor": 6,
  "health": 100,
  "healthMax": 100,
  "speed": 190,
  "outfit": {
    "id": 62
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 42,
  "corpse": 2945,
  "canSeeInvisibility": true,
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Ulathil beia Thratha!",
        "Bahaha aka!",
        "You are not welcome here.",
        "Flee as long as you can.",
        "Death to the defilers!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 10,
      "max": 25,
      "probability": 0.05,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ARROW }
    }]
  },
  "loot": [
    {
      "id": 2544,
      "percentage": 7,
      "min": 1,
      "max": 3
    },
    {
      "id": 2511,
      "percentage": 13
    },
    {
      "id": 2643,
      "percentage": 11
    },
    {
      "id": 2397,
      "percentage": 8
    },
    {
      "id": 2674,
      "percentage": 20,
      "min": 1,
      "max": 2
    },
    {
      "id": 2484,
      "percentage": 11
    },
    {
      "id": 2482,
      "percentage": 15
    }
  ]
}
;
