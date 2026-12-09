import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Demon",
  "article": "a",
  "attack": 10,
  "fistFighting": 15,
  "defense": 8,
  "armor": 6,
  "health": 50,
  "healthMax": 50,
  "speed": 240,
  "outfit": {
    "id": 35
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 25,
  "corpse": 2940,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 15,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 1.0,
      "interval": 100,
      "texts": [
        "Your resistance is futile!"
      ],
      "yells": [
        "MUHAHAHAHA!",
        "I SMELL FEEEEEAAAR!",
        "CHAMEK ATH UTHUL ARAK!",
        "Your soul will be mine!"
      ]
    },
    "spells": [{
      "id": SPELL.EXPLOSION,
      "range": 7,
      "min": 5,
      "max": 20,
      "probability": 0.125,
      "properties": { "size": 1, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.FIREAREA }
    }, {
      "id": SPELL.ENERGY_BEAM,
      "min": 5,
      "max": 20,
      "probability": 0.125,
      "properties": { "size": 8 }
    }]
  },
  "loot": [
    {
      "id": 2230,
      "percentage": 12
    },
    {
      "id": 2449,
      "percentage": 5
    },
    {
      "id": 2379,
      "percentage": 18
    },
    {
      "id": 2667,
      "percentage": 13
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 9
    },
    {
      "id": 2467,
      "percentage": 7.5
    },
    {
      "id": 2461,
      "percentage": 10
    },
    {
      "id": 2235,
      "percentage": 7
    },
    {
      "id": 2406,
      "percentage": 9
    },
    {
      "id": 2559,
      "percentage": 10
    },
    {
      "id": 1294,
      "percentage": 30,
      "min": 1,
      "max": 3
    }
  ]
}
;
