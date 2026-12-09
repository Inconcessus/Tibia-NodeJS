import CONST from "#const/constants.json" with { "type": "json" };

import * as bleed from "./scripts/bleed.js";
import * as burn from "./scripts/burn.js";
import * as sear from "./scripts/sear.js";
import * as poison from "./scripts/poison.js";
import * as energy from "./scripts/energy.js";
import * as haste from "./scripts/haste.js";
import * as drunk from "./scripts/drunk.js";
import * as illusion from "./scripts/illusion.js";
import * as combat from "./scripts/combat.js";
import * as invisible from "./scripts/invisible.js";
import * as food from "./scripts/food.js";
import * as suppressDrunk from "./scripts/suppress-drunk.js";
import * as manashield from "./scripts/manashield.js";
import * as light from "./scripts/light.js";
import * as protectionZone from "./scripts/protection-zone.js";
import * as paralyzed from "./scripts/paralyzed.js";
import * as regeneration from "./scripts/regeneration.js";
import * as muted from "./scripts/muted.js";
import * as markOfTheCobra from "./scripts/mark-of-the-cobra.js";

export default new Map([
  [ CONST.CONDITION.POISON, poison ],
  [ CONST.CONDITION.BURN, burn ],
  [ CONST.CONDITION.SEAR, sear ],
  [ CONST.CONDITION.ENERGY, energy ],
  [ CONST.CONDITION.HASTE, haste ],
  [ CONST.CONDITION.DRUNK, drunk ],
  [ CONST.CONDITION.ILLUSION, illusion ],
  [ CONST.CONDITION.COMBAT, combat ],
  [ CONST.CONDITION.INVISIBLE, invisible ],
  [ CONST.CONDITION.FOOD, food ],
  [ CONST.CONDITION.SUPPRESS_DRUNK, suppressDrunk ],
  [ CONST.CONDITION.BLEED, bleed ],
  [ CONST.CONDITION.MANASHIELD, manashield ],
  [ CONST.CONDITION.LIGHT, light ],
  [ CONST.CONDITION.PROTECTION_ZONE, protectionZone ],
  [ CONST.CONDITION.PARALYZED, paralyzed ],
  [ CONST.CONDITION.REGENERATION, regeneration ],
  [ CONST.CONDITION.MUTED, muted ],
  [ CONST.CONDITION.MARK_OF_THE_COBRA, markOfTheCobra ]
]);
