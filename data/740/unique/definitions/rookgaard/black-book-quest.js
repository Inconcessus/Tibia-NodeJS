import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const BLACK_BOOK_ID = 1955;
const BOOK_CONTENT = "Hardek * Bozo * Sam **** Oswald Partos *** Quentin * Tark *** Harsky *** Stutch * Ferumbras * Frodo ** Noodles ****";

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_BLACK_BOOK_REWARD, { id: BLACK_BOOK_ID, content: BOOK_CONTENT });

}
