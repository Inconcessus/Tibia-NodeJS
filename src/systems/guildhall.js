import { House } from "./house.js";

const Guildhall = function(house) {

  /*
   * Class Guildhall
   * House that is leased by a guild instead of an individual character
   */

  House.call(this, house);

}

Guildhall.prototype = Object.create(House.prototype);
Guildhall.prototype.constructor = Guildhall;

Guildhall.prototype.getGuild = function() {

  /*
   * Guildhall.getGuild
   * Returns the guild that leases the hall, or null when it is unowned
   */

  if(this.owner === null) {
    return null;
  }

  return gameServer.world.guildSystem.getGuild(this.owner);

}

Guildhall.prototype.getGuildName = function() {

  /*
   * Guildhall.getGuildName
   * Returns the name of the leasing guild, or null when the hall is unowned
   */

  return this.owner;

}

Guildhall.prototype.getSteward = function() {

  /*
   * Guildhall.getSteward
   * Returns the character that acts for the hall: its guild's guildmaster
   */

  let guild = this.getGuild();

  if(guild === null) {
    return null;
  }

  let guildmaster = guild.getGuildmaster();

  if(guildmaster === null) {
    return null;
  }

  return guildmaster.getCharacterId();

}

Guildhall.prototype.isOwnedBy = function(characterId) {

  /*
   * Guildhall.isOwnedBy
   * Returns if the house is owned by the players' guild
   */

  let guild = gameServer.world.guildSystem.getPlayerGuild(characterId);

  if(guild === null) {
    return false;
  }

  return this.getGuildName() === guild.getName();

}

Guildhall.prototype.getRentContact = function() {

  /*
   * Guildhall.getRentContact
   * Returns the NPC that collects the rent of the guildhall
   */

  return "the Baron in Edron";

}

Guildhall.prototype.getOwnerName = function() {

  /*
   * Guildhall.getOwnerName
   * Returns the name of the owner based on the character identifier
   */

  let name = this.getGuildName();

  if(name === null) {
    return "no guild";
  }

  return `the guild ${name}`;

}

export { Guildhall }
