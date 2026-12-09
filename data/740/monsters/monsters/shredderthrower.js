import CONST from "#const/constants.json" with { "type": "json" };

import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { DAMAGE } from "#combat/damage.js";

export default {
  "name": "shredderthrower",
  "article": "a",
  "attack": 1,
  "fistFighting": 1,
  "defense": 1,
  "armor": 1,
  "health": 100,
  "healthMax": 100,
  "speed": 0,
  "outfit": {
    "id": 0,
    "details": 1551
  },
  "immunities": [
    [ DAMAGE.PHYSICAL, 0.0 ],
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ],
    [ DAMAGE.MANA_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY,
    CONST.CONDITION.BLEED,
    CONST.CONDITION.PARALYZED,
    CONST.CONDITION.DRUNK
  ],
  "fluidType": CONST.FLUID.NONE,
  "experience": 18,
  "corpse": 2952,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "isObject": true,
  "showName": false,
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "fleeAtHealth": 100,
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 30,
      "max": 110,
      "probability": 1,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.THROWINGSTAR, "effect": CONST.EFFECT.MAGIC.HITBYFIRE }
    }]
  },
  "loot": []
}
;
