import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
export default {
  "name": "Deathslicer",
  "article": "a",
  "attack": 90,
  "fistFighting": 110,
  "defense": 199,
  "armor": 199,
  "health": 8200,
  "healthMax": 8200,
  "speed": 100,
  "outfit": {
    "id": 102
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 0,
  "corpse": 2952,
  "ignoreBlockPathfind": false,
  "pushCreatures": false,
  "canSeeInvisibility": true,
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
    CONST.CONDITION.DRUNK
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.BERSERK,
      "min": 50,
      "max": 200,
      "probability": 0.25,
      "targetSelf": true,
      "properties": { "size": 2, "damageType": DAMAGE.ENERGY, "effect": CONST.EFFECT.MAGIC.BLOCKHIT }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 50,
      "max": 200,
      "probability": 0.5
    }, {
      "id": SPELL.ENERGY_BEAM,
      "range": 7,
      "min": 50,
      "max": 200,
      "probability": 0.3333,
      "properties": { "size": 5, "effect": CONST.EFFECT.MAGIC.MAGIC_RED }
    }]
  },
  "loot": []
}
;
