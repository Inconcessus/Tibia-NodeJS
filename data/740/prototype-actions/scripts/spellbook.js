import { Readable } from "#items/readable.js";

export default function(player, item, toWhere, toIndex) {

  /*
   * onUse
   * Handles use of a spellbook: shows all the spells available to the player
   */

  // Format all learned spells as readable lines sorted by level
  let content = player.spellbook.getSpells().map(x => x.getSpellbookEntry(player)).join("\n\n");

  if(content === "") {
    content = "The spellbook is empty.";
  }

  item.setContent(content);
  player.readableHandler.setFocus(item);

}
