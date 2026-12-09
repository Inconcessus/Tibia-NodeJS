import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Elf Scout",
  "article": "an",
  "attack": 18,
  "fistFighting": 25,
  "defense": 18,
  "armor": 7,
  "health": 160,
  "healthMax": 160,
  "speed": 220,
  "outfit": {
    "id": 64
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 75,
  "corpse": 2981,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "behaviour": {
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Tha'shi Ab'Dendriel!",
        "Feel the sting of my arrows!",
        "Thy blood will quench the soil's thirst!",
        "Evicor guide my arrow.",
        "Your existence will end here!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 15,
      "max": 45,
      "probability": 0.25,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ARROW }
    }]
  },
  "loot": [
    {
      "id": 2544,
      "percentage": 30,
      "min": 1,
      "max": 12
    },
    {
      "id": 2456,
      "percentage": 4
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 5
    },
    {
      "id": 2681,
      "percentage": 18
    },
    {
      "id": 2397,
      "percentage": 6
    },
    {
      "id": 2545,
      "percentage": 15,
      "min": 1,
      "max": 3
    },
    {
      "id": 2642,
      "percentage": 10
    },
    {
      "id": 2484,
      "percentage": 12
    },
    {
      "id": 2482,
      "percentage": 8
    },
    {
      "id": 2031,
      "percentage": 14
    }
  ]
}
;
