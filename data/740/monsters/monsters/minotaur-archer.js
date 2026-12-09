import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Minotaur Archer",
  "article": "a",
  "attack": 15,
  "fistFighting": 20,
  "defense": 8,
  "armor": 7,
  "health": 100,
  "healthMax": 100,
  "speed": 160,
  "outfit": {
    "id": 24
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 65,
  "corpse": 2871,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 10,
    "type": BEHAVIOUR.RANGED,
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Ruan Wihmpy!",
        "Kaplar!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 20,
      "max": 65,
      "probability": 0.3333,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.BOLT }
    }]
  },
  "loot": [
    {
      "id": 2543,
      "percentage": 50,
      "min": 1,
      "max": 15
    },
    {
      "id": 2543,
      "percentage": 80,
      "min": 1,
      "max": 5
    },
    {
      "id": 2465,
      "percentage": 2
    },
    {
      "id": 2455,
      "percentage": 10
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 10
    },
    {
      "id": 2148,
      "percentage": 15,
      "min": 1,
      "max": 20
    },
    {
      "id": 2461,
      "percentage": 5
    },
    {
      "id": 2649,
      "percentage": 5
    },
    {
      "id": 2666,
      "percentage": 10
    },
    {
      "id": 2483,
      "percentage": 1
    },
    {
      "id": 2481,
      "percentage": 2
    }
  ]
}
;
