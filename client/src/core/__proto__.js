String.prototype.capitalize = function() {

  /*
   * String.capitalize
   * Capitalizes a string
   */

  return this.charAt(0).toUpperCase() + this.slice(1).toLowerCase();

}

String.prototype.capitalizeWords = function () {

  /*
   * String.capitalizeWords
   * Capitalizes words in a string with some exceptions
   */

  let exceptions = new Set(["of", "the", "and", "or", "in", "on", "at", "to", "for", "by", "with", "from", "a", "an"]);

  return this.split(" ").map(function(word, index) {

    let lower = word.toLowerCase();

    if(index !== 0 && exceptions.has(lower)) {
      return lower;
    }

    return lower.charAt(0).toUpperCase() + lower.slice(1);

  }).join(" ");

}

Function.prototype.TRUE = function() {

  /*
   * Function.TRUE
   * Function that always returns true!
   */

  return true;

}

Number.prototype.toPercentage = function() {

  /*
   * Number.toPercentage
   * Converts a fraction to a percentage
   */

  return 100 * this.clamp(0, 1);

}

String.prototype.format = function() {

  /*
   * String.format
   * Formats a string with interpolation of %s
   */

  let string = this;

  Array.from(arguments).forEach(function(argument) {
    string = string.replace("%s", argument);
  });

  return string;

}

Number.prototype.formatNumber = function() {

  /*
   * Number.formatNumber
   * Adds commas to large numbers (e.g., 1000 -> 1,000)
   */

  return this.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

}

Array.prototype.head = function() {

  /*
   * Array.head
   * Returns a reference to the first element in an array
   */

  return this[0];

}

Array.prototype.last = function() {

  /*
   * Array.last
   * Returns a reference to the last element in an array
   */

  return this[this.length - 1];

}

Number.prototype.random = function(min, max) {

  /*
   * Number.random
   * Returns a random number between min and max (inclusive)
   */

  return Math.floor(Math.random() * (max - min + 1) + min);

}

Number.prototype.clamp = function(min, max) {

  /*
   * Number.clamp
   * Clamps a number between min and max (both inclusive)
   */

  return Math.min(Math.max(min, this), max);

}

String.prototype.truncate = function(maxLength) {

  /*
   * String.truncate
   * Truncates a string and add ellipses
   */

  if(this.length <= maxLength) {
    return this.toString();
  }

  return this.slice(0, maxLength - 2) + "..";

}

Number.prototype.ounces = function() {

  /*
   * Number.ounces
   * Returns a value as Tibia ounces
   */

  return `${(this / 100).toFixed(2)}oz`;

}

Array.prototype.random = function() {

  /*
   * Array.random
   * Returns a random element from the array
   */

  // No elements
  if(this.length === 0) {
    return null;
  }

  // One element
  if(this.length === 1) {
    return this[0];
  }

  // Random element
  return this[Math.floor(this.length * Math.random())];

}

ImageData.prototype.toJSON = function() {

  /*
   * ImageData.toJSON
   * Serializes the image data class
   */

  let pixels = new Uint32Array(this.data.buffer);

  return new Object({
    "width": this.width,
    "height": this.height,
    "data": Array.from(pixels)
  });

}

Uint8Array.prototype.toJSON = function() {

  /*
   * Uint8Array.toJSON
   * Serializes a byte array (e.g., the minimap walking costs) to a plain array
   */

  return Array.from(this);

}
