import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Skunk",
  "article": "a",
  "attack": 4,
  "fistFighting": 15,
  "defense": 5,
  "armor": 1,
  "health": 20,
  "healthMax": 20,
  "speed": 136,
  "outfit": {
    "id": 106
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 3,
  "corpse": 3046,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 8,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 1,
      "min": 1,
      "max": 2,
      "probability": 0.0167,
      "properties": { "damageType": DAMAGE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }]
  },
  "loot": [
    {
      "id": 2666,
      "percentage": 1,
      "min": 1,
      "max": 2
    }
  ]
}
;
