const CooldownHandler = function(cooldowns) {

  /*
   * Class CooldownHandler
   * Wall-clock cooldowns for a player (e.g. a chat channel). Keyed by a namespaced cooldown
   * identifier and stored as an absolute expiry timestamp, so a cooldown keeps counting down even
   * while the player is offline. Persisted as a [ [ key, expiry ] ] array, mirroring the Storage
   * class
   */

  // Map of namespaced key -> epoch milliseconds at which the cooldown expires
  this.cooldowns = new Map(cooldowns);

}

CooldownHandler.prototype.getKey = function(type, id) {

  /*
   * CooldownHandler.getKey
   * Returns the namespaced cooldown key
   */

  return `${type}:${id}`;

}

CooldownHandler.prototype.isActive = function(type, id) {

  /*
   * CooldownHandler.isActive
   * Returns true if the cooldown for the type and identifier has not yet elapsed
   */

  return this.getRemaining(type, id) > 0;

}

CooldownHandler.prototype.getRemaining = function(type, id) {

  /*
   * CooldownHandler.getRemaining
   * Returns the milliseconds left on a cooldown, or 0 when it is not active
   */

  let key = this.getKey(type, id);

  if(!this.cooldowns.has(key)) {
    return 0;
  }

  return Math.max(0, this.cooldowns.get(key) - Date.now());

}

CooldownHandler.prototype.start = function(type, id, milliseconds) {

  /*
   * CooldownHandler.start
   * Puts a namespaced key on cooldown for a number of milliseconds from now
   */

  this.cooldowns.set(this.getKey(type, id), Date.now() + milliseconds);

}

CooldownHandler.prototype.cancel = function(type, id) {

  /*
   * CooldownHandler.cancel
   * Clears a cooldown early (e.g. an admin reset)
   */

  this.cooldowns.delete(this.getKey(type, id));

}

CooldownHandler.prototype.toJSON = function() {

  /*
   * CooldownHandler.toJSON
   * Serializes the map, dropping cooldowns that have already elapsed so stale keys never pile up
   */

  let active = new Array();

  for(let [ key, expiry ] of this.cooldowns) {
    if(expiry > Date.now()) {
      active.push([ key, expiry ]);
    }
  }

  return active;

}

export { CooldownHandler };
