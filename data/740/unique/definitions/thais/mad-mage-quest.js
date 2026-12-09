import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BOOK: 1972,
  STAR_AMULET: 2131,
  STONE_SKIN_AMULET: 2197,
  HAT_OF_THE_MAD: 2323
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the mad mage rewards: the hat, the amulets and the riddle book
   */

  const RIDDLE_CONTENT = "The riddle\n\nOnce upon a time, there have been a knight, a druid, a paladin and a sorcerer that survived the great battle upon the fields of glory. Some of them were wounded, some not. All were deadly tired. They had to escape from a hord of orcs, a whole tribe with more then 35 fighters. Late in the night, they came to a huge bridge, or at least the rest of a once mighty bridge. It was small and seemed to be not very save. The sorcerer screamed some loud and mighty words and for a second the bridge glew in a blue light.\n \"I see\"  the sorcerer said, \"that this bridge will break down and fall into the water within 60 minutes. So we have to hurry up. It will only hold two of us at the same time and it is a long bridge. The wounded knight will need 25 minutes to go over the bridge, and it will take me 20. The paladin can go faster, so he will be on the other side within 10 minutes.\" \nPointing at the druid he said: \"And you can use your spell to move faster. You will need only 5 minutes.\"\n \"Ok then, let´s go! Don´t waste time\" shouted the knight and started to go. But then he stopped. \"I can´t see anything. The bridge is dangerous. We will need your magic light wand to cross it. Without light we will fall down in the cold and deep water. So always someone has to return to bring back the wand of light to the others.\"\n \"What shall we do now?\" asked the paladin \"How can we all reach the other side before the evil orcs will get us? I have no arrow left and we can´t fight them! In which order we have to pass the bridge? Who should go first?\"\nThe druid started to grumbel: \"Let me say k for knight, d for druid, s for sorcerer, p for paladin. hmmm.... and now let me thing: \n\ndk-d-dp- \n\nand hmmmm nonono.\n\n\nHmmmmmmmmmmmmmmmmmmm.\"\n\"Got it!\" the sorcerer screamed. \"Let´s run!\"\n\n";

  switch(item.getUniqueId()) {
    case UNIQUE_ID.THAIS_MAD_MAGE_HAT_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_MAD_MAGE_HAT_REWARD, { id: ITEM_ID.HAT_OF_THE_MAD });
    case UNIQUE_ID.THAIS_MAD_MAGE_STONE_SKIN_AMULETS_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_MAD_MAGE_STONE_SKIN_AMULETS_REWARD, { id: ITEM_ID.STONE_SKIN_AMULET });
    case UNIQUE_ID.THAIS_MAD_MAGE_STAR_AMULET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_MAD_MAGE_STAR_AMULET_REWARD, { id: ITEM_ID.STAR_AMULET });
    case UNIQUE_ID.THAIS_MAD_MAGE_ROOM_BOOK_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_MAD_MAGE_ROOM_BOOK_REWARD, { id: ITEM_ID.BOOK, content: RIDDLE_CONTENT });
    default:
      return false;
  }

}
