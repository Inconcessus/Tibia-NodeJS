const CreatureLight = function(packet) {

  /*
   * Class CreatureLight
   * Wrapper for light surrounding a creature
   */

  this.level = packet?.level ?? 0;
  this.color = packet?.color ?? 0;

}

CreatureLight.prototype.getColor = function() {

  /*
   * CreatureLight.getColor
   * Returns the color byte of the light
   */

  return this.color;

}

CreatureLight.prototype.getLevel = function() {

  /*
   * CreatureLight.getLevel
   * Returns the byte level of the light
   */

  return this.level;

}

CreatureLight.prototype.getValue = function() {

  /*
   * CreatureLight.getValue
   * Returns the combined byte value of the light 
   */

  // Combine to a single value
  return this.level + (this.color << 16);

}

export { CreatureLight };
