import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { RETVAL_GUILD, GuildRanks } from "#systems/guild-system.js";
import { RETVAL_HOUSE } from "#systems/house-system.js";
import { Guildhall } from "#systems/guildhall.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the Baron script that handles all guild affairs
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Welcomes a player when the Baron accepts the conversation focus
   */

  this.say(`Greetings, ${player.getName()}. Speak to me about guild matters: founding, ranks, nicknames, inviting, joining, leaving, disbanding, leadership, guildhalls or rent. Say leave guildhall to give one up.`);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Handles the focused player explicitly ending the conversation
   */

  this.say("Farewell.");

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Handles the Baron's guild keywords
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am the Baron. I oversee the guilds of this land.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I administer the guilds: ask me about founding, ranks, nicknames, inviting, joining, leaving, disbanding, leadership, guildhalls or rent. Say leave guildhall to give one up.");
      continue;
    }
    if(this.matches(input, "nickname") || this.matches(input, "nicknames") || this.matches(input, "guild", "nickname") || this.matches(input, "guild", "nicknames")) {
      return this.nicknameState;
    }
    if(this.matches(input, "guild") || this.matches(input, "found") || this.matches(input, "founding")) {
      return this.foundState;
    }
    if(this.matches(input, "invite") || this.matches(input, "inviting")) {
      return this.inviteState;
    }
    if(this.matches(input, "rank") || this.matches(input, "ranks") || this.matches(input, "rank", "names") || this.matches(input, "rename", "rank") || this.matches(input, "rename", "ranks") || this.matches(input, "titles")) {
      return this.rankState;
    }
    if(this.matches(input, "join") || this.matches(input, "joining")) {
      return this.joinState;
    }
    if(this.matches(input, "leave", "guildhall") || this.matches(input, "abandon", "guildhall")) {
      return this.leaveGuildhallState;
    }
    if(this.matches(input, "leave") || this.matches(input, "leaving")) {
      return this.leaveState;
    }
    if(this.matches(input, "disband") || this.matches(input, "disbanding")) {
      return this.disbandState;
    }
    if(this.matches(input, "leadership") || this.matches(input, "master")) {
      return this.leadershipState;
    }
    if(this.matches(input, "guildhall")) {
      return this.guildhallState;
    }
    if(this.matches(input, "rent")) {
      return this.rentState;
    }
    if(this.matches(input, "help")) {
      this.say("Ask me about founding, ranks, nicknames, inviting, joining, leaving, disbanding, leadership, guildhalls or rent. Say leave guildhall to give one up.");
      continue;
    }

  }

}

NPCScript.prototype.rankState = function*({ player }) {

  /*
   * NPCScript.rankState
   * Lets the guildmaster rename one of the guild's fixed rank levels
   */

  let guildSystem = gameServer.world.guildSystem;
  let guild = guildSystem.getPlayerGuild(player.getCharacterId());

  if(guild === null) {
    this.say("You are not in a guild.");
    return this.baseState;
  }

  if(guild.getRank(player.getCharacterId()) !== GuildRanks.GUILDMASTER) {
    this.say("Only the guildmaster may rename guild ranks.");
    return this.baseState;
  }

  let ranks = guild.getRanks();
  let rankList = ranks.map((name, index) => `${index + 1}. ${name}`).join(", ");

  this.say(`Your guild ranks are ${rankList}. Which rank would you like to rename?`);

  let rank = Number(yield) - 1;

  if(!Number.isInteger(rank) || rank < 0 || rank >= ranks.length) {
    this.say(`Choose a rank from 1 to ${ranks.length}.`);
    return this.baseState;
  }

  this.say(`What shall the rank ${ranks[rank]} be called?`);

  let name = (yield).trim();

  if(!guildSystem.isValidRankName(name)) {
    this.say("A rank name must contain only letters and spaces and be between 2 and 20 characters long.");
    return this.baseState;
  }

  name = name.capitalizeWords();

  if(ranks[rank].toLowerCase() === name.toLowerCase()) {
    this.say(`That rank is already called ${ranks[rank]}.`);
    return this.baseState;
  }

  if(ranks.some((existing, index) => index !== rank && existing.toLowerCase() === name.toLowerCase())) {
    this.say("Another guild rank already has that name.");
    return this.baseState;
  }

  this.say(`Shall I rename ${ranks[rank]} to ${name}?`);

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let result = guildSystem.renameGuildRank(rank, name, player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      this.say(`So be it. The rank is now called ${name}.`);
      break;
    case RETVAL_GUILD.NO_GUILD:
      this.say("You are not in a guild.");
      break;
    case RETVAL_GUILD.NO_PERMISSION:
      this.say("Only the guildmaster may rename guild ranks.");
      break;
    case RETVAL_GUILD.INVALID_RANK:
      this.say("That guild rank does not exist.");
      break;
    case RETVAL_GUILD.INVALID_RANK_NAME:
      this.say("That is no proper name for a guild rank.");
      break;
    case RETVAL_GUILD.RANK_NAME_TAKEN:
      this.say("Another guild rank already has that name.");
      break;
    default:
      this.say("I cannot rename that guild rank.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.nicknameState = function*({ player }) {

  /*
   * NPCScript.nicknameState
   * Lets the guildmaster set or clear a member's guild nickname
   */

  let guildSystem = gameServer.world.guildSystem;
  let guild = guildSystem.getPlayerGuild(player.getCharacterId());

  if(guild === null) {
    this.say("You are not in a guild.");
    return this.baseState;
  }

  if(guild.getRank(player.getCharacterId()) !== GuildRanks.GUILDMASTER) {
    this.say("Only the guildmaster may change guild nicknames.");
    return this.baseState;
  }

  this.say("Whose guild nickname would you like to change?");

  let name = (yield).trim().capitalizeWords();
  let characterId = gameServer.world.playerHandler.getPlayerIdByName(name);

  if(characterId === null) {
    this.say("There is no one by that name.");
    return this.baseState;
  }

  if(!guild.isMember(characterId)) {
    this.say("That player is not a member of your guild.");
    return this.baseState;
  }

  let currentNickname = guild.getNickname(characterId);

  if(currentNickname === null) {
    this.say(`What nickname shall ${name} have? Say none to leave the member without one.`);
  } else {
    this.say(`${name} is currently known as ${currentNickname}. What shall the new nickname be? Say none to remove it.`);
  }

  let nickname = (yield).trim();

  if(nickname === "none") {
    nickname = null;
  } else {
    if(!guildSystem.isValidNickname(nickname)) {
      this.say("A nickname must contain only letters and spaces and be between 2 and 20 characters long.");
      return this.baseState;
    }

    nickname = nickname.capitalizeWords();

  }

  if(currentNickname === nickname) {
    if(nickname === null) {
      this.say(`${name} already has no guild nickname.`);
    } else {
      this.say(`${name} is already known as ${nickname}.`);
    }
    return this.baseState;
  }

  if(nickname === null) {
    this.say(`Shall I remove ${name}'s guild nickname?`);
  } else {
    this.say(`Shall ${name} be known as ${nickname} in the guild?`);
  }

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let result = guildSystem.setGuildMemberNickname(characterId, nickname, player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      if(nickname === null) {
        this.say(`${name}'s guild nickname has been removed.`);
      } else {
        this.say(`So be it. ${name} is now known as ${nickname} in the guild.`);
      }
      break;
    case RETVAL_GUILD.NO_GUILD:
      this.say("You are not in a guild.");
      break;
    case RETVAL_GUILD.NO_PERMISSION:
      this.say("Only the guildmaster may change guild nicknames.");
      break;
    case RETVAL_GUILD.NOT_MEMBER:
      this.say("That player is not a member of your guild.");
      break;
    case RETVAL_GUILD.INVALID_NICKNAME:
      this.say("That is no proper guild nickname.");
      break;
    default:
      this.say("I cannot change that guild nickname.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.foundState = function*({ player }) {

  /*
   * NPCScript.foundState
   * Founds a new guild with the player as its guildmaster
   */

  // The fee to create a guild
  const GUILD_FOUNDING_COST = 10000;

  let guildSystem = gameServer.world.guildSystem;

  if(guildSystem.getPlayerGuild(player.getCharacterId()) !== null) {
    this.say("You are already in a guild.");
    return this.baseState;
  }

  this.say("Very well. What shall your guild be called?");

  let name = (yield).trim();

  // Rejected here as well so a bad name never reaches the confirmation
  if(!guildSystem.isValidGuildName(name)) {
    this.say("That is no proper name for a guild.");
    return this.baseState;
  }

  // Registered under the name the guild is stored and displayed by
  name = name.capitalizeWords();

  this.say(`Founding the guild ${name} costs ${GUILD_FOUNDING_COST} gold coins. Shall I register it with you as its guildmaster?`);

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let exchangeSystem = gameServer.world.exchangeSystem;

  // Refuse before founding so the fee is only ever charged on a guild that is actually registered
  if(!exchangeSystem.hasGold(player, GUILD_FOUNDING_COST)) {
    this.say(`You need ${GUILD_FOUNDING_COST} gold coins to found a guild.`);
    return this.baseState;
  }

  let result = guildSystem.createNewGuild(name, player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      exchangeSystem.takeGold(player, GUILD_FOUNDING_COST);
      this.say(`So be it! The guild ${name} has been founded and you are its guildmaster.`);
      break;
    case RETVAL_GUILD.NAME_TAKEN:
      this.say("A guild with that name already exists.");
      break;
    case RETVAL_GUILD.INVALID_NAME:
      this.say("That is no proper name for a guild.");
      break;
    case RETVAL_GUILD.ALREADY_IN_GUILD:
      this.say("You are already in a guild.");
      break;
    default:
      this.say("I cannot found that guild.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.inviteState = function*({ player }) {

  /*
   * NPCScript.inviteState
   * Lets the guildmaster invite another player to the guild
   */

  // The fee to send an invitation
  const GUILD_INVITE_COST = 1000;

  this.say("Who would you like to invite to your guild?");

  let name = (yield).trim().capitalizeWords();

  this.say(`Inviting ${name} costs ${GUILD_INVITE_COST} gold coins. Shall I send word to them?`);

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let exchangeSystem = gameServer.world.exchangeSystem;

  // Refuse before inviting so the fee is only ever charged on an invitation that is actually sent
  if(!exchangeSystem.hasGold(player, GUILD_INVITE_COST)) {
    this.say(`You need ${GUILD_INVITE_COST} gold coins to send an invitation.`);
    return this.baseState;
  }

  let result = gameServer.world.guildSystem.inviteGuild(name, player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      exchangeSystem.takeGold(player, GUILD_INVITE_COST);
      this.say(`I have sent word to ${name}. They may ask me to join your guild.`);
      break;
    case RETVAL_GUILD.NO_GUILD:
      this.say("You are not in a guild.");
      break;
    case RETVAL_GUILD.NO_PERMISSION:
      this.say("Only the guildmaster may invite new members.");
      break;
    case RETVAL_GUILD.PLAYER_NOT_FOUND:
      this.say("There is no one by that name.");
      break;
    case RETVAL_GUILD.TARGET_SELF:
      this.say("You cannot invite yourself.");
      break;
    case RETVAL_GUILD.ALREADY_MEMBER:
      this.say("That player is already a member of your guild.");
      break;
    case RETVAL_GUILD.ALREADY_INVITED:
      this.say("That player has already been invited.");
      break;
    default:
      this.say("I cannot send that invitation.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.joinState = function*({ player }) {

  /*
   * NPCScript.joinState
   * Lets an invited player join a guild
   */

  this.say("Which guild would you like to join?");

  let name = (yield).trim().capitalizeWords();
  let result = gameServer.world.guildSystem.joinGuild(name, player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      this.say(`Welcome to ${name}!`);
      break;
    case RETVAL_GUILD.ALREADY_IN_GUILD:
      this.say("You are already in a guild.");
      break;
    case RETVAL_GUILD.GUILD_NOT_FOUND:
      this.say("There is no guild by that name.");
      break;
    case RETVAL_GUILD.NOT_INVITED:
      this.say("You have not been invited to that guild.");
      break;
    default:
      this.say("You cannot join that guild.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.leaveState = function*({ player }) {

  /*
   * NPCScript.leaveState
   * Lets a member leave the guild: the sole remaining member disbands it
   */

  this.say("Are you sure you want to leave your guild?");

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let result = gameServer.world.guildSystem.leaveGuild(player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      this.say("You have left your guild.");
      break;
    case RETVAL_GUILD.NO_GUILD:
      this.say("You are not in a guild.");
      break;
    case RETVAL_GUILD.IS_GUILDMASTER:
      this.say("A guildmaster must pass on the leadership before leaving.");
      break;
    default:
      this.say("You cannot leave your guild.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.disbandState = function*({ player }) {

  /*
   * NPCScript.disbandState
   * Lets the guildmaster disband the guild entirely
   */

  this.say("Disbanding your guild will evict its guildhall and cannot be undone. Are you sure?");

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let result = gameServer.world.guildSystem.disbandGuild(player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      this.say("Your guild has been disbanded.");
      break;
    case RETVAL_GUILD.NO_GUILD:
      this.say("You are not in a guild.");
      break;
    case RETVAL_GUILD.NO_PERMISSION:
      this.say("Only the guildmaster may disband the guild.");
      break;
    default:
      this.say("You cannot disband your guild.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.leadershipState = function*({ player }) {

  /*
   * NPCScript.leadershipState
   * Lets the guildmaster pass the leadership and the guildhall to a member
   */

  this.say("Who shall become the new guildmaster of your guild?");

  let name = (yield).trim().capitalizeWords();
  let result = gameServer.world.guildSystem.changeGuildmaster(name, player.getCharacterId());

  switch(result) {
    case RETVAL_GUILD.SUCCESS:
      this.say(`So be it. ${name} now leads your guild and its guildhall.`);
      break;
    case RETVAL_GUILD.NO_GUILD:
      this.say("You are not in a guild.");
      break;
    case RETVAL_GUILD.NO_PERMISSION:
      this.say("Only the guildmaster may pass on the leadership.");
      break;
    case RETVAL_GUILD.PLAYER_NOT_FOUND:
      this.say("There is no one by that name.");
      break;
    case RETVAL_GUILD.NOT_MEMBER:
      this.say("That player is not a member of your guild.");
      break;
    case RETVAL_GUILD.TARGET_SELF:
      this.say("You already lead your guild.");
      break;
    default:
      this.say("The leadership cannot be passed on.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.guildhallState = function*({ player }) {

  /*
   * NPCScript.guildhallState
   * Rents an available guildhall to an eligible guildmaster: this may be done
   * alongside a regular house
   */

  if(gameServer.world.houseSystem.getPlayerGuildhall(player.getCharacterId()) !== null) {
    this.say("You already own a guildhall.");
    return this.baseState;
  }

  this.say("Which guildhall would you like to rent for your guild? Tell me its name.");

  let rentalHouse = gameServer.world.houseSystem.getHouseByName(yield);

  if(rentalHouse === null) {
    this.say("I know of no guildhall by that name.");
    return this.baseState;
  }

  if(!(rentalHouse instanceof Guildhall)) {
    this.say("That is not a guildhall.");
    return this.baseState;
  }

  if(rentalHouse.isOwned()) {
    this.say("That guildhall is already owned.");
    return this.baseState;
  }

  this.say(`Taking ${rentalHouse.name} for your guild calls for a downpayment of ${rentalHouse.getDownpayment()} gold coins, after which the rent is ${rentalHouse.getRent()} gold coins a period. Would you like to rent it?`);

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let result = gameServer.world.houseSystem.rentHouse(player, rentalHouse);

  switch(result) {
    case RETVAL_HOUSE.SUCCESS:
      this.say(`The guildhall is yours and its rent is paid through ${rentalHouse.getRentPaidUntilDate()}.`);
      break;
    case RETVAL_HOUSE.GUILDHALL_NOT_ELIGIBLE:
      this.say("Only the guildmaster of a guild with at least five members may rent a guildhall.");
      break;
    case RETVAL_HOUSE.NOT_ENOUGH_MONEY:
      this.say(`You need ${rentalHouse.getDownpayment()} gold coins in your backpack for the downpayment.`);
      break;
    case RETVAL_HOUSE.HOUSE_ALREADY_OWNED:
      this.say("That guildhall already has an owner.");
      break;
    case RETVAL_HOUSE.ALREADY_OWNS_HOUSE:
      this.say("You already own a guildhall.");
      break;
    case RETVAL_HOUSE.NOT_PREMIUM:
      this.say("You need a premium account to rent this guildhall.");
      break;
    default:
      this.say("I cannot complete that rental.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.rentState = function*({ player }) {

  /*
   * NPCScript.rentState
   * Prepays the guildhall lease of the guildmaster
   */

  let guildhall = gameServer.world.houseSystem.getPlayerGuildhall(player.getCharacterId());

  if(guildhall === null) {
    this.say("You do not own a guildhall.");
    return this.baseState;
  }

  let paidUntil = guildhall.getRentPaidUntilDate();
  this.say(`The rent for ${guildhall.name} is ${guildhall.getRent()} gold coins and is paid through ${paidUntil}. Would you like to prepay another period?`);

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let result = gameServer.world.houseSystem.payRent(player, guildhall);

  switch(result) {
    case RETVAL_HOUSE.SUCCESS: {
      let nextDue = guildhall.getRentPaidUntilDate();
      this.say(`Your rent is now paid through ${nextDue}.`);
      break;
    }
    case RETVAL_HOUSE.PREPAY_LIMIT:
      this.say(`You may only prepay ${gameServer.world.houseSystem.getMaximumPrepaidPeriods()} periods ahead.`);
      break;
    case RETVAL_HOUSE.NOT_ENOUGH_MONEY:
      this.say(`You need ${guildhall.getRent()} gold coins in your backpack.`);
      break;
    default:
      this.say("I cannot accept that rent payment.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.leaveGuildhallState = function*({ player }) {

  /*
   * NPCScript.leaveGuildhallState
   * Gives up the guildhall lease held by the guildmaster
   */

  let guildhall = gameServer.world.houseSystem.getPlayerGuildhall(player.getCharacterId());

  if(guildhall === null) {
    this.say("You do not own a guildhall.");
    return this.baseState;
  }

  this.say(`Do you really want to give up ${guildhall.name}? The belongings of your guild will be sent to you and the rent you paid is not returned.`);

  if((yield) !== "yes") {
    this.say("Then not.");
    return this.baseState;
  }

  let result = gameServer.world.houseSystem.leaveHouse(player, guildhall);

  switch(result) {
    case RETVAL_HOUSE.SUCCESS:
      this.say(`Your guild has given up ${guildhall.name}. Its belongings are on their way to you.`);
      break;
    case RETVAL_HOUSE.NO_HOUSE:
      this.say("You do not own a guildhall.");
      break;
    case RETVAL_HOUSE.NOT_OWNER:
      this.say("Only the guildmaster may give up the guildhall.");
      break;
    default:
      this.say("I cannot end that lease.");
      break;
  }

  return this.baseState;

}

export { NPCScript };
