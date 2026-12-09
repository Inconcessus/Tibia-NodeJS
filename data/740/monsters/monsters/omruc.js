import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Omruc",
  "article": "a",
  "attack": 65,
  "fistFighting": 75,
  "defense": 65,
  "armor": 60,
  "health": 4300,
  "healthMax": 4300,
  "speed": 370,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 2950,
  "corpse": 3016,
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
  "meleePoison": 65,
  "maxSummons": 4,
  "behaviour": {
    "type": BEHAVIOUR.RANGED,
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 30, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Psssst, I am over chhhere.",
        "Now chhhou shhhee me ... Now chhhou don't.",
        "Chhhhou are marked ashhh my prey.",
        "Catchhhh me if chhhou can.",
        "Bullshhheye.",
        "Die!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 100,
      "max": 300,
      "probability": 0.2,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ARROW, "effect": CONST.EFFECT.MAGIC.EXPLOSIONHIT }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 150,
      "max": 350,
      "probability": 0.2,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISONARROW, "effect": CONST.EFFECT.MAGIC.GREEN_RINGS }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 200,
      "max": 250,
      "probability": 0.125,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.BURSTARROW, "effect": CONST.EFFECT.MAGIC.EXPLOSIONHIT }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 150,
      "max": 200,
      "probability": 0.05
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.25,
      "properties": {
        "strength": 100,
        "duration": 50000
      }
    }, {
      "id": SPELL.HEALING,
      "min": 50,
      "max": 150,
      "probability": 0.1667,
      "targetSelf": true
    }, {
      "id": SPELL.INVISIBLE,
      "probability": 0.3333,
      "targetSelf": true,
      "properties": { "duration": 20000 }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1429,
      "properties": { "id": MONSTER.STALKER }
    }]
  },
  "loot": [
    {
      "id": 2544,
      "percentage": 20,
      "min": 1,
      "max": 25
    },
    {
      "id": 2195,
      "percentage": 0.1
    },
    {
      "id": 2546,
      "percentage": 40,
      "min": 1,
      "max": 15
    },
    {
      "id": 2352,
      "percentage": 100
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 80
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 85
    },
    {
      "id": 2148,
      "percentage": 35,
      "min": 1,
      "max": 95
    },
    {
      "id": 2545,
      "percentage": 60,
      "min": 1,
      "max": 20
    },
    {
      "id": 2547,
      "percentage": 10,
      "min": 1,
      "max": 5
    },
    {
      "id": 2674,
      "percentage": 80,
      "min": 1,
      "max": 2
    },
    {
      "id": 2145,
      "percentage": 10,
      "min": 1,
      "max": 3
    },
    {
      "id": 2165,
      "percentage": 5
    },
    {
      "id": 2154,
      "percentage": 1
    }
  ]
}
