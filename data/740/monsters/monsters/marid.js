import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Marid",
  "article": "a",
  "attack": 35,
  "fistFighting": 55,
  "defense": 35,
  "armor": 24,
  "health": 550,
  "healthMax": 550,
  "speed": 234,
  "outfit": {
    "id": 104
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 300,
  "corpse": 3040,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY,
    CONST.CONDITION.PARALYZED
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
        "Simsalabim",
        "Feel the power of my magic, tiny mortal!",
        "Be careful what you wish for.",
        "Wishes can come true."
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 35,
      "max": 75,
      "probability": 0.5,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.HITBYFIRE }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 25,
      "max": 90,
      "probability": 0.25,
      "properties": { "damageType": DAMAGE.ENERGY, "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.ENERGYHIT }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 7,
      "min": 30,
      "max": 90,
      "probability": 0.2,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.DEATH }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.125,
      "properties": {
        "strength": 75,
        "duration": 15000
      }
    }, {
      "id": SPELL.DRUNK,
      "range": 7,
      "probability": 0.2,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.TELEPORT, "duration": 60000 }
    }, {
      "id": SPELL.CREATURE_ILLUSION,
      "range": 7,
      "probability": 0.1667,
      "properties": { "id": 74 }
    }, {
      "id": SPELL.ENERGY_STORM,
      "probability": 0.1667,
      "targetSelf": true,
      "properties": {
        "size": 2,
        "damage": 25,
        "ticks": 3,
        "interval": 10000,
        "effect": CONST.EFFECT.MAGIC.ENERGYHIT
      }
    }, {
      "id": SPELL.HEALING,
      "min": 15,
      "max": 65,
      "probability": 0.1429,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1429,
      "properties": { "id": 12 }
    }]
  },
  "loot": [
    {
      "id": 2158,
      "percentage": 0.1
    },
    {
      "id": 1872,
      "percentage": 2.5
    },
    {
      "id": 2677,
      "percentage": 25,
      "min": 1,
      "max": 25
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 50
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 80
    },
    {
      "id": 2442,
      "percentage": 20
    },
    {
      "id": 2663,
      "percentage": 0.2
    },
    {
      "id": 2063,
      "percentage": 20
    },
    {
      "id": 2146,
      "percentage": 7,
      "min": 1,
      "max": 2
    },
    {
      "id": 2183,
      "percentage": 0.5
    },
    {
      "id": 2070,
      "percentage": 0.3
    }
  ]
}
;
