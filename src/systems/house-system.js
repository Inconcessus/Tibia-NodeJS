import CONFIG from "#config" with { "type": "json" };
import { House } from "./house.js";
import { Guildhall } from "./guildhall.js";
import { TIME } from "../world/world-clock.js";

// Static house information
import houses from "#data/houses/definitions.json" with {"type": "json"};

const RETVAL_HOUSE = {
  SUCCESS: 0,
  NO_HOUSE: 1,
  PREPAY_LIMIT: 2,
  NOT_ENOUGH_MONEY: 3,
  HOUSE_NOT_FOUND: 4,
  HOUSE_ALREADY_OWNED: 5,
  ALREADY_OWNS_HOUSE: 6,
  GUILDHALL_NOT_ELIGIBLE: 7,
  NOT_PREMIUM: 8,
  NOT_OWNER: 9
};

const HouseSystem = function() {

  /*
   * Class HouseSystem
   * Wrapper for the system responsible for managing houses
   */

  this.houses = new Map();

  // A house is looked up by its identifier and, when a player names it to a landlord, by its name
  this.nameMap = new Map();

  // Wrap the static house data and index each wrapper by both its identifier and its name
  for(let house of houses) {
    let wrapper = this.createHouse(house);
    this.houses.set(wrapper.getId(), wrapper);
    this.nameMap.set(wrapper.name.toLowerCase(), wrapper);
  }

  // Reverse indexes rebuilt from the leases on load: a personal house is keyed by its owning
  // character, a guildhall by the name of its owning guild. A guildmaster can hold one of each
  this.ownerMap = new Map();
  this.guildMap = new Map();

}

HouseSystem.prototype.createHouse = function(house) {

  /*
   * HouseSystem.createHouse
   * Wraps the static data of a single house in the class for its kind
   */

  if(house.guildhall) {
    return new Guildhall(house);
  }

  return new House(house);

}

HouseSystem.prototype.getPlayerHouse = function(id) {

  /*
   * HouseSystem.getPlayerHouse
   * Returns the house owned by a player
   */

  if(!this.ownerMap.has(id)) {
    return null;
  }

  return this.ownerMap.get(id);

}

HouseSystem.prototype.getGuildhall = function(guildName) {

  /*
   * HouseSystem.getGuildhall
   * Returns the guildhall leased by the guild with the passed name, or null when it leases none
   */

  if(!this.guildMap.has(guildName)) {
    return null;
  }

  return this.guildMap.get(guildName);

}

HouseSystem.prototype.getPlayerGuildhall = function(characterId) {

  /*
   * HouseSystem.getPlayerGuildhall
   * Returns the guildhall the character holds the lease of: only the guildmaster of a
   * guild that owns a guildhall holds it, other members merely have access to it
   */

  let guild = gameServer.world.guildSystem.getPlayerGuild(characterId);

  if(guild === null) {
    return null;
  }

  let guildhall = this.getGuildhall(guild.getName());

  if(guildhall === null) {
    return null;
  }

  let guildmaster = guild.getGuildmaster();

  if(guildmaster === null || guildmaster.getCharacterId() !== characterId) {
    return null;
  }

  return guildhall;

}

HouseSystem.prototype.getHouse = function(id) {

  /*
   * HouseSystem.getHouse
   * Returns reference to a house based on the house identifier
   */

  if(!this.houses.has(id)) {
    return null;
  }

  return this.houses.get(id);

}

HouseSystem.prototype.getHouseByName = function(name) {

  /*
   * HouseSystem.getHouseByName
   * Returns the house that carries the passed name regardless of case, or null when none does
   */

  let key = name.trim().toLowerCase();

  if(!this.nameMap.has(key)) {
    return null;
  }

  return this.nameMap.get(key);

}

HouseSystem.prototype.getAllHouses = function() {

  /*
   * HouseSystem.getAllHouses
   * Returns an array of all houses
   */

  return Array.from(this.houses.values());

}

HouseSystem.prototype.getRentPeriodMilliseconds = function() {

  /*
   * HouseSystem.getRentPeriodMilliseconds
   * Returns the length of a single rental period in milliseconds
   */

  return CONFIG.WORLD.HOUSES.RENT_PERIOD_DAYS * TIME.DAILY;

}

HouseSystem.prototype.getRentNoticeMilliseconds = function() {

  /*
   * HouseSystem.getRentNoticeMilliseconds
   * Returns how long before the due date a rent notice is mailed in milliseconds
   */

  return CONFIG.WORLD.HOUSES.RENT_NOTICE_DAYS * TIME.DAILY;

}

HouseSystem.prototype.getMaximumPrepaidPeriods = function() {

  /*
   * HouseSystem.getMaximumPrepaidPeriods
   * Returns the maximum number of rental periods that can be prepaid
   */

  return CONFIG.WORLD.HOUSES.MAX_PREPAID_PERIODS;

}

HouseSystem.prototype.getInitialRentPaidUntil = function(now = Date.now()) {

  /*
   * HouseSystem.getInitialRentPaidUntil
   * Returns the timestamp until which the rent is paid when a lease is first taken
   */

  return now + this.getRentPeriodMilliseconds();

}

HouseSystem.prototype.isRentExpired = function(house, now = Date.now()) {

  /*
   * HouseSystem.isRentExpired
   * Returns true if the rent of the house is no longer paid at the passed time
   */

  return house.getRentPaidUntil() <= now;

}

HouseSystem.prototype.removeHouseOwner = function(houseId) {

  /*
   * HouseSystem.removeHouseOwner
   * Evicts a house and clears the owner lookup after the house clears its owner
   */

  let house = this.getHouse(houseId);

  if(house === null) {
    return;
  }

  if(!house.isOwned()) {
    return;
  }

  // A guildhall is keyed by its leasing guild in the lookup
  if(house instanceof Guildhall) {
    let guildName = house.getGuildName();
    house.evictOwner();
    this.guildMap.delete(guildName);
    return;
  }

  // A regular house is keyed by its owner in the lookup
  let owner = house.getSteward();
  house.evictOwner();
  this.ownerMap.delete(owner);

}

HouseSystem.prototype.removePremiumHouses = function(characterId) {

  /*
   * HouseSystem.removePremiumHouses
   * Evicts the character from owned houses that can only be kept with premium
   */

  let house = this.getPlayerHouse(characterId);

  if(house !== null && house.requiresPremium()) {
    this.removeHouseOwner(house.getId());
  }

  let guildhall = this.getPlayerGuildhall(characterId);

  if(guildhall !== null && guildhall.requiresPremium()) {
    this.removeHouseOwner(guildhall.getId());
  }

}

HouseSystem.prototype.setGuildhallOwner = function(houseId, characterId) {

  /*
   * HouseSystem.setGuildhallOwner
   * Assigns a free guildhall to the guild the character is guildmaster of
   */

  let house = this.getHouse(houseId);

  if(!(house instanceof Guildhall)) {
    return false;
  }

  let guild = this.eligibleGuildFor(characterId);

  if(guild === null) {
    return false;
  }

  // The hall must be free and the guild must not already hold one
  if(house.isOwned() || this.getGuildhall(guild.getName()) !== null) {
    return false;
  }

  this.bindGuildhall(house, guild.getName());
  this.startLease(house);
  return true;

}

HouseSystem.prototype.setHouseOwner = function(houseId, characterId) {

  /*
   * HouseSystem.setHouseOwner
   * Assigns a free personal house to a character; guildhalls are taken through setGuildhallOwner
   */

  let house = this.getHouse(houseId);

  if(house === null || house instanceof Guildhall) {
    return false;
  }

  // The house must be free and the character must not already hold one
  if(house.isOwned() || this.ownerMap.has(characterId)) {
    return false;
  }

  this.bindHouseOwner(house, characterId);
  this.startLease(house);
  return true;

}

HouseSystem.prototype.bindGuildhall = function(house, guildName) {

  /*
   * HouseSystem.bindGuildhall
   * Records that a guild leases a guildhall: the hall stores the guild name in its owner field and
   * the guild is indexed to the hall. Its guildmaster is resolved only when someone must act for it
   */

  house.setOwner(guildName);
  this.guildMap.set(guildName, house);

}

HouseSystem.prototype.bindHouseOwner = function(house, characterId) {

  /*
   * HouseSystem.bindHouseOwner
   * Records that a character owns a personal house: the house stores the character in its owner
   * field and the character is indexed to the house
   */

  house.setOwner(characterId);
  this.ownerMap.set(characterId, house);

}

HouseSystem.prototype.startLease = function(house) {

  /*
   * HouseSystem.startLease
   * Begins a fresh rental period from now for a newly taken lease
   */

  house.setRentPaidUntil(this.getInitialRentPaidUntil());
  house.setRentedSince(Date.now());

}

HouseSystem.prototype.eligibleGuildFor = function(characterId) {

  /*
   * HouseSystem.eligibleGuildFor
   * Returns the guild the character may take a guildhall for, or null: they must be the guildmaster
   * of a guild large enough to hold one
   */

  let guild = gameServer.world.guildSystem.getPlayerGuild(characterId);

  if(guild === null || !guild.canOwnGuildhall()) {
    return null;
  }

  let guildmaster = guild.getGuildmaster();

  if(guildmaster === null || guildmaster.getCharacterId() !== characterId) {
    return null;
  }

  return guild;

}

HouseSystem.prototype.rentHouse = function(player, house) {

  /*
   * HouseSystem.rentHouse
   * Rents an available house to a player, dispatching to the flow for its kind of house
   */

  if(house === null) {
    return RETVAL_HOUSE.HOUSE_NOT_FOUND;
  }

  // Some houses may only be rented by premium accounts
  if(house.requiresPremium() && !player.isPremium()) {
    return RETVAL_HOUSE.NOT_PREMIUM;
  }

  if(house.isOwned()) {
    return RETVAL_HOUSE.HOUSE_ALREADY_OWNED;
  }

  if(house instanceof Guildhall) {
    return this.rentGuildhall(player, house);
  }

  return this.rentResidence(player, house);

}

HouseSystem.prototype.rentGuildhall = function(player, house) {

  /*
   * HouseSystem.rentGuildhall
   * Leases a guildhall to the guild of the acting guildmaster against its downpayment
   */

  let guild = this.eligibleGuildFor(player.getCharacterId());

  if(guild === null) {
    return RETVAL_HOUSE.GUILDHALL_NOT_ELIGIBLE;
  }

  // A guild may hold only one guildhall
  if(this.getGuildhall(guild.getName()) !== null) {
    return RETVAL_HOUSE.ALREADY_OWNS_HOUSE;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, house.getDownpayment())) {
    return RETVAL_HOUSE.NOT_ENOUGH_MONEY;
  }

  this.bindGuildhall(house, guild.getName());
  this.startLease(house);

  return RETVAL_HOUSE.SUCCESS;

}

HouseSystem.prototype.rentResidence = function(player, house) {

  /*
   * HouseSystem.rentResidence
   * Leases a personal house to a character against its downpayment; they may hold only one
   */

  let characterId = player.getCharacterId();

  if(this.ownerMap.has(characterId)) {
    return RETVAL_HOUSE.ALREADY_OWNS_HOUSE;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, house.getDownpayment())) {
    return RETVAL_HOUSE.NOT_ENOUGH_MONEY;
  }

  this.bindHouseOwner(house, characterId);
  this.startLease(house);

  return RETVAL_HOUSE.SUCCESS;

}

HouseSystem.prototype.payRent = function(player, house, periods = 1, now = Date.now()) {

  /*
   * HouseSystem.payRent
   * Prepays one or more rental periods of the passed (guild)house with coins from the owner's backpack
   */

  if(house === null) {
    return RETVAL_HOUSE.NO_HOUSE;
  }

  if(!house.canExtendRent(periods, now)) {
    return RETVAL_HOUSE.PREPAY_LIMIT;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, periods * house.getRent())) {
    return RETVAL_HOUSE.NOT_ENOUGH_MONEY;
  }

  // Extends from the previous due date so a late payment settles the overdue period first
  house.extendRent(periods);

  return RETVAL_HOUSE.SUCCESS;

}

HouseSystem.prototype.leaveHouse = function(player, house) {

  /*
   * HouseSystem.leaveHouse
   * Ends the lease of a (guild)house at the request of its owner without refunding the rent already paid
   */

  if(house === null) {
    return RETVAL_HOUSE.NO_HOUSE;
  }

  // Compared against the lease holder and not isOwnedBy: a guildhall is owned by
  // its guildmaster and must not be given up by any other member of the guild
  if(house.getSteward() !== player.getCharacterId()) {
    return RETVAL_HOUSE.NOT_OWNER;
  }

  this.removeHouseOwner(house.getId());

  return RETVAL_HOUSE.SUCCESS;

}

HouseSystem.prototype.createRentDueNotice = function(house) {

  /*
   * HouseSystem.createRentDueNotice
   * Creates a Postmaster letter for the rental period that is about to expire
   */

  let due = house.getRentPaidUntilDate();
  let message = [
    `Rent due notice for ${house.name}`,
    "",
    `Your rent of ${house.getRent()} gold coins is due on ${due}.`,
    `Ask ${house.getRentContact()} about rent before the due date to keep it.`
  ].join("\n");

  return gameServer.world.mailSystem.createPostmanLetter(message);

}

HouseSystem.prototype.sendRentDueNotice = function(house) {

  /*
   * HouseSystem.sendRentDueNotice
   * Mails a rent reminder to the owning character, including guildmasters
   */

  let recipient = house.getOwnerRecipientName();

  if(recipient === null) {
    return;
  }

  let letter = this.createRentDueNotice(house);
  gameServer.world.mailSystem.sendMail(recipient, [ letter ]);

  // One notice per rental period: the check runs long before the period is over
  house.setRentNotice(true);

}

HouseSystem.prototype.scheduleRentCheck = function() {

  /*
   * HouseSystem.scheduleRentCheck
   * Schedules the next pass over the leases: rent is measured in days
   */

  gameServer.world.eventQueue.addEventSeconds(
    this.handleRentCheck.bind(this),
    CONFIG.WORLD.HOUSES.RENT_CHECK_SECONDS
  );

}

HouseSystem.prototype.handleRentCheck = function() {

  /*
   * HouseSystem.handleRentCheck
   * Processes the leases and schedules the next pass
   */

  this.processRents();
  this.scheduleRentCheck();

}

HouseSystem.prototype.processRents = function(now = Date.now()) {

  /*
   * HouseSystem.processRents
   * Evicts the leases whose grace period has expired and mails a notice to the leases close to their due date
   */

  for(let house of this.getAllHouses()) {

    if(!house.isOwned()) {
      continue;
    }

    this.processHouseRent(house, now);

  }

}

HouseSystem.prototype.processHouseRent = function(house, now) {

  /*
   * HouseSystem.processHouseRent
   * Evicts a single lease that ran out or gives its owner notice that it is about to
   */

  if(this.isRentExpired(house, now)) {
    return this.removeHouseOwner(house.getId());
  }

  // The owner was already told about this period
  if(house.hasRentNotice()) {
    return;
  }

  // Still further from its due date than the notice period
  if((house.getRentPaidUntil() - now) > this.getRentNoticeMilliseconds()) {
    return;
  }

  this.sendRentDueNotice(house);

}

HouseSystem.prototype.loadItems = function() {

  /*
   * HouseSystem.loadItems
   * Loads all stored house items from the database
   */

  // Read the house information stored in the database
  let houseData = gameServer.sqliteDatabase.loadHouses();

  for(let row of houseData) {

    // Serialize each row
    let lease = JSON.parse(row.data);

    this.restoreLease(lease);

    // Add player items
    gameServer.database.addHouseItems(lease.tiles);

  }

  // Catch up rental state only after every house item has been restored. Expired
  // houses can then use the normal eviction path without losing their contents.
  this.processRents();

  this.scheduleRentCheck();

}

HouseSystem.prototype.restoreLease = function(lease) {

  /*
   * HouseSystem.restoreLease
   * Restores a persisted lease, including whether its owner already had notice: a lease stored
   * before the notice was recorded carries no flag and is treated as not yet given notice
   */

  let house = this.getHouse(lease.id);

  if(house === null) {
    return;
  }

  // The owner field names the leasing guild for a guildhall and the owning character for a house
  if(house instanceof Guildhall) {
    this.bindGuildhall(house, lease.owner);
  } else {
    this.bindHouseOwner(house, lease.owner);
  }

  house.setRentPaidUntil(lease.rentPaidUntil);
  house.setRentNotice(lease.rentNoticed);
  house.setRentedSince(lease.rentedSince);
  house.restoreAccessLists(lease);

}

export { HouseSystem, RETVAL_HOUSE };
