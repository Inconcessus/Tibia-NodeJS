import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Yeti",
  "article": "the",
  "attack": 53,
  "fistFighting": 79,
  "defense": 43,
  "armor": 28,
  "health": 950,
  "healthMax": 950,
  "speed": 250,
  "outfit": {
    "id": 110
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 460,
  "corpse": 3055,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.ENERGY, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.ENERGY
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 30, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Yooodelaaahooohooo!",
        "Yooodelaaaheeeheee!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 15,
      "max": 185,
      "probability": 0.1429,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.SNOWBALL, "effect": CONST.EFFECT.MAGIC.POFF }
    }, {
      "id": SPELL.ENERGY_WAVE,
      "range": 3,
      "min": 45,
      "max": 165,
      "probability": 0.1111,
      "properties": { "effect": CONST.EFFECT.MAGIC.POFF }
    }]
  },
  "loot": [
    {
      "id": 2644,
      "percentage": 0.1
    },
    {
      "id": 2148,
      "percentage": 60,
      "min": 1,
      "max": 10
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 20
    },
    {
      "id": 2671,
      "percentage": 35,
      "min": 1,
      "max": 6
    },
    {
      "id": 2666,
      "percentage": 75,
      "min": 1,
      "max": 4
    },
    {
      "id": 2111,
      "percentage": 50,
      "min": 1,
      "max": 22
    },
    {
      "id": 2129,
      "percentage": 0.5
    }
  ]
}
;
