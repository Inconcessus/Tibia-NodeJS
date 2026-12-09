import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Beholder",
  "article": "a",
  "attack": 12,
  "fistFighting": 35,
  "defense": 20,
  "armor": 5,
  "health": 260,
  "healthMax": 260,
  "speed": 150,
  "outfit": {
    "id": 17
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 170,
  "corpse": 2908,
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
  "maxSummons": 6,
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
        "Eye for eye!",
        "Here's looking at you!",
        "Let me take a look at you!",
        "You've got the look!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 15,
      "max": 30,
      "probability": 0.0667,
      "properties": { "damageType": DAMAGE.ENERGY, "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.ENERGYHIT }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 10,
      "max": 35,
      "probability": 0.0625,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.HITBYFIRE }
    }, {
      "id": SPELL.SUDDEN_DEATH,
      "range": 7,
      "min": 10,
      "max": 40,
      "probability": 0.0769
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 20,
      "max": 25,
      "probability": 0.0714,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 7,
      "min": 5,
      "max": 40,
      "probability": 0.0588
    }, {
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 10,
      "max": 15,
      "probability": 0.05,
      "properties": { "effect": CONST.EFFECT.MAGIC.MAGIC_RED }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1111,
      "properties": { "id": 103 }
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
      "max": 12
    },
    {
      "id": 2148,
      "percentage": 80,
      "min": 1,
      "max": 16
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 20
    },
    {
      "id": 2397,
      "percentage": 9
    },
    {
      "id": 2394,
      "percentage": 7
    },
    {
      "id": 2181,
      "percentage": 0.5
    },
    {
      "id": 2175,
      "percentage": 5
    },
    {
      "id": 2509,
      "percentage": 4
    },
    {
      "id": 2377,
      "percentage": 4
    },
    {
      "id": 2512,
      "percentage": 3
    }
  ]
}
;
