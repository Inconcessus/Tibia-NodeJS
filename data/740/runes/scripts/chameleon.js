import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";
import { Item } from "#items/item.js";

export default function onCast(source, target, targetIndex) {

  /*
   * onCast
   * Callback fired when the chameleon rune is used: disguises the caster as an item for a
   * limited time. On a tile that is the top item lying there; inside a container or
   * equipment slot it is the item at the targeted index
   */

  // Resolve the targeted item: a tile ignores the index and yields its top item
  let item = target.peekIndex(targetIndex);

  if(item === null) {
    return false;
  }

  if(!(item instanceof Item)) {
    return false;
  }

  if(!item.isMoveable()) {
    return false;
  }

  let properties = new Properties();
  properties.set("id", item.getClientId());

  // Chameleon rune transforms the caster
  return source.spellbook.castSpell(SPELL.CHAMELEON, source, properties);

}
