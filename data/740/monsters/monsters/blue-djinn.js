import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Blue Djinn",
  "article": "a",
  "attack": 30,
  "fistFighting": 50,
  "defense": 30,
  "armor": 20,
  "health": 330,
  "healthMax": 330,
  "speed": 220,
  "outfit": {
    "id": 80
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 190,
  "corpse": 3001,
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
    "type": BEHAVIOUR.HOSTILE,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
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
      "min": 15,
      "max": 60,
      "probability": 0.5,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.HITBYFIRE }
    }, {
      "id": SPELL.ENERGY_CONDITION,
      "range": 7,
      "probability": 0.3333,
      "properties": {
        "projectile": CONST.EFFECT.PROJECTILE.ENERGY,
        "damage": 20,
        "ticks": 3,
        "interval": 10000
      }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 7,
      "min": 25,
      "max": 80,
      "probability": 0.25,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.DEATH }
    }, {
      "id": SPELL.DRUNK,
      "range": 7,
      "probability": 0.2,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.TELEPORT, "duration": 30000 }
    }, {
      "id": SPELL.CREATURE_ILLUSION,
      "range": 7,
      "probability": 0.1667,
      "properties": { "id": 74 }
    }]
  },
  "loot": [
    {
      "id": 2745,
      "percentage": 0.5
    },
    {
      "id": 1978,
      "percentage": 2.5
    },
    {
      "id": 2684,
      "percentage": 25
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 50
    },
    {
      "id": 2663,
      "percentage": 0.1
    },
    {
      "id": 2063,
      "percentage": 7.5
    },
    {
      "id": 2146,
      "percentage": 2.5,
      "min": 1,
      "max": 4
    }
  ]
}
;
