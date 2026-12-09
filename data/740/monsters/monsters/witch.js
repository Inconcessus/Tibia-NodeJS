import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Witch",
  "article": "a",
  "attack": 18,
  "fistFighting": 18,
  "defense": 12,
  "armor": 8,
  "health": 300,
  "healthMax": 300,
  "speed": 204,
  "outfit": {
    "id": 54
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 120,
  "corpse": 3065,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.ENERGY
  ],
  "behaviour": {
    "fleeAtHealth": 30,
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Horax pokti!",
        "Hihihihi!",
        "Herba budinia ex!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 15,
      "max": 40,
      "probability": 0.2,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.HITBYFIRE }
    }, {
      "id": SPELL.FIRE_FIELD,
      "range": 7,
      "probability": 0.125,
      "properties": { "size": 1 }
    }]
  },
  "loot": [
    {
      "id": 2551,
      "percentage": 20
    },
    {
      "id": 2654,
      "percentage": 50
    },
    {
      "id": 2696,
      "percentage": 40
    },
    {
      "id": 2651,
      "percentage": 20
    },
    {
      "id": 2687,
      "percentage": 30,
      "min": 1,
      "max": 8
    },
    {
      "id": 2199,
      "percentage": 2.5
    },
    {
      "id": 2148,
      "percentage": 10,
      "min": 1,
      "max": 10
    },
    {
      "id": 2643,
      "percentage": 50
    },
    {
      "id": 2405,
      "percentage": 40
    },
    {
      "id": 2402,
      "percentage": 0.5
    },
    {
      "id": 2800,
      "percentage": 9
    },
    {
      "id": 2185,
      "percentage": 1
    },
    {
      "id": 2129,
      "percentage": 10
    }
  ]
}
;
