import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Minotaur Mage",
  "article": "a",
  "attack": 15,
  "fistFighting": 18,
  "defense": 40,
  "armor": 18,
  "health": 155,
  "healthMax": 155,
  "speed": 170,
  "outfit": {
    "id": 23
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 150,
  "corpse": 2866,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.ENERGY, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.ENERGY
  ],
  "behaviour": {
    "type": BEHAVIOUR.RANGED,
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Kaplar!"
      ],
      "whispers": [
        "Learrn tha secrret uf deathhh!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 15,
      "max": 30,
      "probability": 0.1667,
      "properties": { "damageType": DAMAGE.ENERGY, "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.ENERGYHIT }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 30,
      "max": 65,
      "probability": 0.0909,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.FIREAREA }
    }, {
      "id": SPELL.ENERGY_FIELD,
      "range": 7,
      "probability": 0.1111
    }]
  },
  "loot": [
    {
      "id": 2465,
      "percentage": 4
    },
    {
      "id": 2684,
      "percentage": 10,
      "min": 1,
      "max": 7
    },
    {
      "id": 2648,
      "percentage": 2
    },
    {
      "id": 2404,
      "percentage": 4
    },
    {
      "id": 2817,
      "percentage": 70
    },
    {
      "id": 2148,
      "percentage": 80,
      "min": 1,
      "max": 10
    },
    {
      "id": 2403,
      "percentage": 10
    },
    {
      "id": 2461,
      "percentage": 10
    },
    {
      "id": 2649,
      "percentage": 15
    },
    {
      "id": 2050,
      "percentage": 30,
      "min": 1,
      "max": 2
    },
    {
      "id": 2189,
      "percentage": 0.5
    }
  ]
}
;
