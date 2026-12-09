const Properties = function(properties = {}) {

  /*
   * Class Properties
   * A bag of tunable properties addressed by key, shared by spell casts and conditions
   */

  this.properties = new Map(Object.entries(properties));

}

Properties.prototype.get = function(key, fallback = null) {

  /*
   * Properties.get
   * Returns a property, or the fallback when it was never set or was set to nothing
   */

  let value = this.properties.get(key);

  if(value === null || value === undefined) {
    return fallback;
  }

  return value;

}

Properties.prototype.has = function(key) {

  /*
   * Properties.has
   * Returns true if the property exists 
   */

  return this.properties.has(key);

}

Properties.prototype.set = function(key, value) {

  /*
   * Properties.set
   * Sets a single property, leaving the others in place
   */

  this.properties.set(key, value);

}

Properties.prototype.toJSON = function() {

  /*
   * Properties.toJSON
   * Serializes the bag to a plain object so a save keeps its familiar shape
   */

  return Object.fromEntries(this.properties);

}

export { Properties };
