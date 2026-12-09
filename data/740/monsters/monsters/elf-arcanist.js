import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Elf Arcanist",
  "article": "an",
  "attack": 20,
  "fistFighting": 25,
  "defense": 20,
  "armor": 15,
  "health": 220,
  "healthMax": 220,
  "speed": 220,
  "outfit": {
    "id": 63
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 175,
  "corpse": 2979,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY
  ],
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
        "Feel my wrath!",
        "For the Daughter of the Stars!",
        "I'll bring balance upon you!",
        "Tha'shi Cenath!",
        "Vihil Ealuel!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 15,
      "max": 30,
      "probability": 0.0909,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ARROW }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 10,
      "max": 40,
      "probability": 0.0833,
      "properties": { "damageType": DAMAGE.ENERGY, "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.ENERGYHIT }
    }, {
      "id": SPELL.SUDDEN_DEATH,
      "range": 7,
      "min": 10,
      "max": 70,
      "probability": 0.1111
    }, {
      "id": SPELL.HEALING,
      "min": 13,
      "max": 55,
      "probability": 0.2,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 2544,
      "percentage": 6,
      "min": 1,
      "max": 3
    },
    {
      "id": 2260,
      "percentage": 18
    },
    {
      "id": 2032,
      "percentage": 5.5
    },
    {
      "id": 2689,
      "percentage": 14
    },
    {
      "id": 2047,
      "percentage": 22
    },
    {
      "id": 2198,
      "percentage": 2
    },
    {
      "id": 2747,
      "percentage": 7
    },
    {
      "id": 2652,
      "percentage": 7
    },
    {
      "id": 2600,
      "percentage": 9
    },
    {
      "id": 2177,
      "percentage": 1
    },
    {
      "id": 2682,
      "percentage": 22
    },
    {
      "id": 2642,
      "percentage": 13
    },
    {
      "id": 1949,
      "percentage": 30
    },
    {
      "id": 2802,
      "percentage": 5
    },
    {
      "id": 2401,
      "percentage": 11
    },
    {
      "id": 2189,
      "percentage": 1
    },
    {
      "id": 2154,
      "percentage": 0.2
    }
  ]
}
;
