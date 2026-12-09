import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Elder Beholder",
  "article": "an",
  "attack": 16,
  "fistFighting": 45,
  "defense": 26,
  "armor": 13,
  "health": 500,
  "healthMax": 500,
  "speed": 170,
  "outfit": {
    "id": 108
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 280,
  "corpse": 3052,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "maxSummons": 12,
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
        "653768764!",
        "Let me take a look at you!",
        "Inferior creatures, bow before my power!",
        "659978 54764!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 15,
      "max": 60,
      "probability": 0.0714,
      "properties": { "damageType": DAMAGE.ENERGY, "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.ENERGYHIT }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 10,
      "max": 70,
      "probability": 0.0667,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.HITBYFIRE }
    }, {
      "id": SPELL.SUDDEN_DEATH,
      "range": 7,
      "min": 10,
      "max": 80,
      "probability": 0.0833
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 20,
      "max": 50,
      "probability": 0.0769,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 7,
      "min": 5,
      "max": 80,
      "probability": 0.0556
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 7,
      "min": 5,
      "max": 80,
      "probability": 0.0556
    }, {
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 10,
      "max": 30,
      "probability": 0.0526,
      "properties": { "effect": CONST.EFFECT.MAGIC.MAGIC_RED }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.1,
      "properties": {
        "strength": 90,
        "duration": 20000
      }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.125,
      "properties": { "id": 54 }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1111,
      "properties": { "id": 27 }
    }]
  },
  "loot": [
    {
      "id": 2518,
      "percentage": 0.1
    },
    {
      "id": 2148,
      "percentage": 90,
      "min": 1,
      "max": 24
    },
    {
      "id": 2148,
      "percentage": 80,
      "min": 1,
      "max": 32
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 35
    },
    {
      "id": 2397,
      "percentage": 12
    },
    {
      "id": 2394,
      "percentage": 10
    },
    {
      "id": 2175,
      "percentage": 1
    },
    {
      "id": 2509,
      "percentage": 6
    },
    {
      "id": 2377,
      "percentage": 6
    }
  ]
}
;
