import CONST from "#const/constants.json" with { "type": "json" };

const QuestSystem = function() {

  /*
   * Class QuestSystem
   * Stateless system that creates and delivers one-time quest rewards to players
   */

}

QuestSystem.prototype.addQuestReward = function(player, thing) {

  /*
   * QuestSystem.addQuestReward
   * Adds a quest reward directly to a player's inventory without dropping it on the floor
   */

  // Cannot carry
  if(!player.hasSufficientCapacity(thing)) {
    player.sendCancelMessage("You do not have enough capacity.");
    return false;
  }

  if(!player.equipment.hasSufficientInventorySpace([ thing ])) {
    player.sendCancelMessage("You do not have enough room.");
    return false;
  }

  if(!player.equipment.addToInventory(thing)) {
    player.sendCancelMessage("The reward could not be delivered.");
    return false;
  }

  return true;

}

QuestSystem.prototype.claimQuestReward = function(player, source, storage, rewardDefinition) {

  /*
   * QuestSystem.claimQuestReward
   * Creates and atomically delivers a one-time quest reward from a source that was used
   */

  // Nothing is built for a reward that was already taken
  if(player.storage.getStorage(storage) !== null) {
    player.sendServerMessage(this.getEmptyMessage(source), CONST.COLOR.LIGHTGREEN);
    return false;
  }

  // Serialize from JSON
  let thing = gameServer.database.fromJSON(rewardDefinition);

  // Something went wrong
  if(thing === null) {
    return false;
  }

  // A refused reward was never handed over: nothing of it remains anywhere
  if(!this.addQuestReward(player, thing)) {
    thing.cleanup();
    return false;
  }

  // Complete
  player.setStorage(storage, 1);
  player.sendServerMessage(`You have found ${thing.getSubjectString()}.`, CONST.COLOR.LIGHTGREEN);

  return true;

}

QuestSystem.prototype.getEmptyMessage = function(source) {

  /*
   * QuestSystem.getEmptyMessage
   * Names the emptied container after the source that was used, falling back to a chest
   */

  if(source === null) {
    return "It is empty.";
  }

  return `The ${source.getName()} is empty.`;

}

export { QuestSystem };
