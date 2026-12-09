const DamageMapEntry = function() {

  /*
   * Class DamageMapEntry
   * Container for player that has done monster damage
   */

  this.damage = 0;
  this.aggro = 0;

}

DamageMapEntry.prototype.getDamage = function() {

  /*
   * DamageMapEntry.getDamage
   * Returns the amount of damage
   */

  return this.damage;

}

DamageMapEntry.prototype.getAggro = function() {

  /*
   * DamageMapEntry.getAggro
   * Returns the amount of aggro
   */

  return this.aggro;

}

DamageMapEntry.prototype.addDamage = function(amount) {

  /*
   * DamageMapEntry.addDamage
   * Adds an amount of damage and aggro
   */

  this.damage = this.damage + amount;
  this.aggro = this.aggro + amount;

}

export { DamageMapEntry };
