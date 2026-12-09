import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BARRIER: 387,
  JOURNAL_BOOK: 1955,
  BOOK: 1972,
  BAG: 1987,
  CRYSTAL_KEY: 2090,
  TALON: 2151,
  GOLD_COIN: 2148,
  MIGHT_RING: 2164,
  DRAGON_NECKLACE: 2201,
  GIANT_SMITHHAMMER: 2321,
  TWO_HANDED_SWORD: 2377,
  SPIKE_SWORD: 2383,
  BURST_ARROW: 2546,
  POWER_BOLT: 2547
});

const KRENDORAK_KEY_ACTION_ID = 3702;

const BARRIER_POSITION = new Position(32780, 32231, 7);

// Krendorak's dying journal, sealed in the chest with his last belongings
const KRENDORAK_JOURNAL_CONTENT = "This is the Journal of Krendorak, \nthe last of the Nightmare Knights:\n\nI tried to discover the secret of \nmy ancestors, but I failed. \nThe damned dragons tricked me! \nI escaped but I know I'm mortaly \nwounded. Even if I could get out off here, \nI will never make it to Knightwatch Tower \nto use its secret to resupply. Since \nnow that Camdrek is dead I will never be \nable to open it...\nIt is so hot, my sight is fading...\nMay the gods forgive my failing...\n";

// The lament of the last dreamer, left behind when the order fell
const DREAM_BOOK_CONTENT = "... the dreammaster retreated to the world behind the curtains of awareness, I cant reach him, now that the last hall of dreams is lost to the forces of evil. I sealed Goshnar's grave so noone can enter the pits without knowledge of our secret. I will try to retreat to knightwatch tower and wait for a dreamer in possession of the key, so we can travel one of the dreampaths to a safer place to regroup and plan a counterattack. I fear we have to recruit new members and there is only little time left to train them. I hope Taciror will not waste our last forces in a futile attack on the ruthless seven. Our order has never truly recovered from the losses in our war against Goshnar and his undead hordes. Now with the death of our leaders and best warriors in the attack of the demonic forces we don't stand a chance against our enemies. Our only hope is to gather new forces and retake the chamber of dreams. Of couse I know the right method to distract hugo long enough to get past him. The dreammaster is important to teach our recruits in the old ways and the art of dreamwalking. We need a leader for our cause and we need him bad. Headless we will fail and fall. It's already uncertain who took the nightmare chronicles out of the pits and I have no idea where they hid them. They are fighting about power and influence but unity is the key to success. Our whole order is centred about unity. All our rituals and procedures rooted on unity and sharing, they can't neglect it.";

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_SMITHHAMMER_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_SMITHHAMMER_REWARD, { id: ITEM_ID.GIANT_SMITHHAMMER });
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_GOLD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_GOLD_REWARD, { id: ITEM_ID.GOLD_COIN, count: 100 });
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_TALON_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_TALON_REWARD, { id: ITEM_ID.TALON });
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_AMMUNITION_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_AMMUNITION_BAG_REWARD,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.BURST_ARROW, count: 12 }, { id: ITEM_ID.POWER_BOLT, count: 5 } ] }
      );
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_SWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_SWORD_REWARD, { id: ITEM_ID.TWO_HANDED_SWORD });
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_BACKPACK_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_BACKPACK_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.JOURNAL_BOOK, content: KRENDORAK_JOURNAL_CONTENT },
            { id: ITEM_ID.SPIKE_SWORD },
            { id: ITEM_ID.DRAGON_NECKLACE },
            { id: ITEM_ID.MIGHT_RING },
            { id: ITEM_ID.CRYSTAL_KEY, actionId: KRENDORAK_KEY_ACTION_ID }
          ]
        }
      );
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_DREAM_BOOK_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_DREAM_BOOK_REWARD,
        { id: ITEM_ID.BOOK, content: DREAM_BOOK_CONTENT }
      );
    case UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_LEVER:
      break;
    default:
      return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(BARRIER_POSITION);

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.hasItem(ITEM_ID.BARRIER)) {
    tile.removeItem(ITEM_ID.BARRIER);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !tile.hasItem(ITEM_ID.BARRIER)) {
    tile.addItem(ITEM_ID.BARRIER);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
