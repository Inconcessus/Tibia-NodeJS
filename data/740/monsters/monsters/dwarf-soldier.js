import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Dwarf Soldier",
  "article": "a",
  "attack": 21,
  "fistFighting": 42,
  "defense": 20,
  "armor": 9,
  "health": 135,
  "healthMax": 135,
  "speed": 176,
  "outfit": {
    "id": 71
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 70,
  "corpse": 2985,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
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
        "Hail Durin!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 10,
      "max": 30,
      "probability": 0.125,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.BOLT }
    }]
  },
  "loot": [
    {
      "id": 2208,
      "percentage": 0.1
    },
    {
      "id": 2378,
      "percentage": 2.5
    },
    {
      "id": 2543,
      "percentage": 40,
      "min": 1,
      "max": 4
    },
    {
      "id": 2464,
      "percentage": 9
    },
    {
      "id": 2455,
      "percentage": 4
    },
    {
      "id": 2525,
      "percentage": 5
    },
    {
      "id": 2148,
      "percentage": 35,
      "min": 1,
      "max": 12
    },
    {
      "id": 2554,
      "percentage": 10
    },
    {
      "id": 2481,
      "percentage": 12
    },
    {
      "id": 2787,
      "percentage": 40,
      "min": 1,
      "max": 2
    }
  ]
}
;
