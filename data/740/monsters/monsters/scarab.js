import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";

export default {
  "name": "Scarab",
  "article": "a",
  "attack": 25,
  "fistFighting": 42,
  "defense": 26,
  "armor": 21,
  "health": 320,
  "healthMax": 320,
  "speed": 160,
  "outfit": {
    "id": LOOKTYPES.MONSTER.SCARAB
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 120,
  "corpse": 3013,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "fleeAtHealth": 80,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.POISON_FIELD,
      "probability": 0.2,
      "targetSelf": true
    }, {
      "id": SPELL.PROJECTILE,
      "range": 1,
      "min": 5,
      "max": 20,
      "probability": 0.1667,
      "properties": { "damageType": DAMAGE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.HASTE,
      "probability": 0.05,
      "targetSelf": true,
      "properties": {
        "strength": 45,
        "duration": 4000
      }
    }]
  },
  "loot": [
    {
      "id": 2544,
      "percentage": 5,
      "min": 1,
      "max": 3
    },
    {
      "id": 2439,
      "percentage": 0.3
    },
    {
      "id": 2148,
      "percentage": 70.5,
      "min": 1,
      "max": 12
    },
    {
      "id": 2148,
      "percentage": 44.5,
      "min": 1,
      "max": 40
    },
    {
      "id": 2442,
      "percentage": 0.5
    },
    {
      "id": 2666,
      "percentage": 54,
      "min": 1,
      "max": 2
    },
    {
      "id": 2159,
      "percentage": 1
    },
    {
      "id": 2159,
      "percentage": 0.1
    },
    {
      "id": 2150,
      "percentage": 0.5
    },
    {
      "id": 2149,
      "percentage": 0.3
    }
  ]
}
;
