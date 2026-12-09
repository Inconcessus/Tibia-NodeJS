import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Necromancer",
  "article": "a",
  "attack": 40,
  "fistFighting": 30,
  "defense": 40,
  "armor": 50,
  "meleePoison": 90,
  "health": 580,
  "healthMax": 580,
  "speed": 184,
  "outfit": {
    "id": 9
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 580,
  "corpse": 3058,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON
  ],
  "maxSummons": 4,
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
        "Your corpse will be mine!",
        "Taste the sweetness of death!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 20,
      "max": 80,
      "probability": 0.2,
      "properties": { "effect": CONST.EFFECT.MAGIC.DRAWBLOOD }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 30,
      "max": 65,
      "probability": 0.1667,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.HEALING,
      "min": 13,
      "max": 55,
      "probability": 0.25,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1667,
      "properties": { "id": 56 }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1429,
      "properties": { "id": 55 }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.125,
      "properties": { "id": 79 }
    }]
  },
  "loot": [
    {
      "id": 2195,
      "percentage": 0.2
    },
    {
      "id": 2423,
      "percentage": 1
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
      "id": 2663,
      "percentage": 0.5
    },
    {
      "id": 2483,
      "percentage": 10
    },
    {
      "id": 2406,
      "percentage": 15
    },
    {
      "id": 2436,
      "percentage": 0.1
    }
  ]
}
;
