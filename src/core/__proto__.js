Math.roll = function(value) {

  /*
   * Math.roll
   * Returns true with a probability equal to the passed value
   */

  return this.random() <= value;

}

Number.prototype.roll = function() {

  /*
   * Number.roll
   * Returns true with a probability equal to the number itself
   */

  return Math.random() <= this;

}

Array.prototype.shuffle = function() {

  for(let i = this.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [this[i], this[j]] = [this[j], this[i]];
  }

  return this;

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

Number.prototype.randomExp = function(min, max, lambda) {

  /*
   * Number.randomExp
   * Returns a random non-uniform between min, max depending on the value lambda (1 uniform) (< 1 bias towards high) (> 1 bias towards low)
   */

  return Math.floor(Math.pow(Math.random(), lambda) * (max - min + 1)) + min;

}

Array.prototype.popRandom = function() {

  /*
   * Array.popRandom
   * Pops a random element from the array
   */

  // Not possible
  if(this.length === 0) {
    return null;
  }

  return this.splice(Number.prototype.random(0, this.length - 1), 1).pop();

}

Number.prototype.random = function(min, max) {

  /*
   * Number.random
   * Returns a random number between min and max (both inclusive)
   */

  return Math.floor(Math.random() * (max - min + 1)) + min;

}

Number.prototype.clamp = function(min, max) {

  /*
   * Number.clamp
   * Returns the number clamped between the minimum and maximum
   */

  return Math.min(Math.max(min, this), max);

}

Number.prototype.isValidBitFlag = function() {

  /*
   * Number.isValidBitFlag
   * Returns true if the given number if a valid bit flag (power of 2)
   */

  return this !== 0 && (this & (this - 1)) === 0;

}

Array.prototype.nullfilter = function() {

  /*
   * Array.nullfilter
   * Applies the array filter operation and eliminates elements that are null
   */

  return this.filter(x => x !== null);

}

String.prototype.capitalize = function() {

  /*
   * String.capitalize
   * Capitalizes a string
   */

  let thing = this.toLowerCase();

  return thing.charAt(0).toUpperCase() + thing.slice(1);

}

String.prototype.capitalizeWords = function() {

  /*
   * String.capitalizeWords
   * Capitalizes words in a string with some exceptions
   */

  // Do not capitalize these words
  let exceptions = new Set(["of", "the", "and", "or", "in", "on", "at", "to", "for", "by", "with", "from", "a", "an"]);

  return this.split(" ").map(function(word, index) {

    let lower = word.toLowerCase();

    // Unless it is the first
    if(index !== 0 && exceptions.has(lower)) {
      return lower;
    }

    return lower.charAt(0).toUpperCase() + lower.slice(1);

  }).join(" ");

}

String.prototype.isWellCasedName = function() {

  /*
   * String.isWellCasedName
   * Returns true if the string is letter-only words joined by single spaces where a capital only ever opens a word
   */

  const NAME_PATTERN = /^[\p{L}]+(?: [\p{L}]+)*$/u;
  const INTERIOR_CAPITAL_PATTERN = /(?<=\p{L})\p{Lu}/u;

  return NAME_PATTERN.test(this) && !INTERIOR_CAPITAL_PATTERN.test(this);

}

Array.prototype.head = function() {

  /*
   * Array.head
   * Returns a reference to the first element in an array
   */

  if(this.length === 0) {
    return null;
  }

  // First element
  return this[0];

}

Array.prototype.last = function() {

  /*
   * Array.last
   * Returns a reference to the last element in an array
   */

  if(this.length === 0) {
    return null;
  }

  return this[this.length - 1];

}

Array.prototype.range = function(min, max) {

  /*
   * Array.range
   * Returns a range of integers from min to max (both inclusive)
   */

  return Array(max - min + 1).fill(0).map((x, i) => min + i);

}

Set.prototype.toJSON = function() {

  /*
   * Set.toJSON
   * Implements serialization for sets
   */

  return Array.from(this);

}

String.prototype.encode = function() {

  /* 
   * String.encode
   * Encodes a string to UTF-8 and returns the buffer and length
   */

  if(this === "") {
    return new Uint8Array();
  }

  return new TextEncoder("utf-8").encode(this);

}

Map.prototype.getKeyByValue = function(value) {

  /*
   * Map.getKeyByValue
   * Returns the first key that maps to the passed value or null when it is not in the map
   */

  for(let [ key, thing ] of this) {
    if(thing === value) {
      return key;
    }
  }

  return null;

}
