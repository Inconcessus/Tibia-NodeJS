import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const BOOK_ID = 1972;
const DIARY_CONTENT = "Diary of Hengis Wulfson\n...\nI can only hope I can escape the \ncyclops someday. For now I have \noccupied their chief with an attempt \nto learn to read and write, but for \nhow long?\nI'm so desperate. \nWhat a foolish idea to travel here to \nsearch the famous treasures of this \nancient, knightly order. \nI wish I had never heard about it. \nI wish I had never sung that song. \nNo clue how many unfortunate souls I have lured to death with it.\n";

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_CYCLOPS_BOOK_REWARD,
    { id: BOOK_ID, content: DIARY_CONTENT }
  );

}
