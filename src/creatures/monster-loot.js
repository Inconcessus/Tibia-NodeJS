const MonsterLoot = function(loot) {

  /*
   * Class MonsterLoot
   * Wrapper for a single loot entry
   */

  this.id = loot.id;
  this.percentage = loot.percentage ?? 100;
  this.min = loot.min ?? 1;
  this.max = loot.max ?? 1;

  // Loot that is carried inside this entry when it is a container
  this.inside = loot.inside ?? [];

}

MonsterLoot.prototype.getId = function() {

  /*
   * MonsterLoot.getId
   * Returns the item identifier of the loot entry
   */

  return this.id;

}

MonsterLoot.prototype.roll = function() {

  /*
   * MonsterLoot.roll
   * Rolls whether a loot item should be added to the creature
   */

  // The configured percentage is rolled as a fraction
  return (0.01 * this.percentage).roll();

}

MonsterLoot.prototype.rollCount = function() {

  /*
   * MonsterLoot.rollCount
   * Rolls a logarithmically (1/count) weighted count for stackable items bounded by min/max
   */

  // Inverse-sample the reciprocal distribution directly instead of scanning every count
  return Math.floor(this.min * Math.pow((this.max + 1) / this.min, Math.random()));

}

MonsterLoot.prototype.hasCount = function() {

  /*
   * MonsterLoot.hasCount
   * Returns true if the count should be set on the item
   */

  return this.min >= 1 && this.max >= 2;

}

MonsterLoot.prototype.hasInside = function() {

  /*
   * MonsterLoot.hasInside
   * Returns true if the loot entry is a container that carries other loot
   */

  return this.inside.length > 0;

}

MonsterLoot.prototype.getInside = function() {

  /*
   * MonsterLoot.getInside
   * Returns the loot entries that are carried inside this entry
   */

  return this.inside;

}

export { MonsterLoot };
