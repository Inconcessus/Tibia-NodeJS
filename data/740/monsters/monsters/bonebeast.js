import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Bonebeast",
  "article": "a",
  "attack": 47,
  "fistFighting": 75,
  "defense": 45,
  "armor": 40,
  "meleePoison": 110,
  "health": 515,
  "healthMax": 515,
  "speed": 218,
  "outfit": {
    "id": 101
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 580,
  "corpse": 3031,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 20,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Cccchhhhhhhhh!",
        "Knooorrrrr!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 20,
      "max": 45,
      "probability": 0.1,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.BANSHEE_SING,
      "min": 10,
      "max": 40,
      "probability": 0.1429,
      "targetSelf": true,
      "properties": { "size": 2, "effect": CONST.EFFECT.MAGIC.MAGIC_RED }
    }, {
      "id": SPELL.POISON_STORM,
      "probability": 0.125,
      "targetSelf": true,
      "min": 48,
      "max": 48,
      "properties": {
        "size": 2,
        "effect": CONST.EFFECT.MAGIC.POISONAREA
      }
    }, {
      "id": SPELL.HEALING,
      "min": 15,
      "max": 45,
      "probability": 0.1111,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 2231,
      "percentage": 10
    },
    {
      "id": 2230,
      "percentage": 50
    },
    {
      "id": 2449,
      "percentage": 5
    },
    {
      "id": 2541,
      "percentage": 2
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 90
    },
    {
      "id": 2796,
      "percentage": 1.5
    },
    {
      "id": 2463,
      "percentage": 8
    },
    {
      "id": 2229,
      "percentage": 20
    }
  ]
}
;
