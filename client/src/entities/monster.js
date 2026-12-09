import { Creature } from "./creature.js";

const Monster = function(data) {

  /*
   * Class Monster
   * Creature that is a monster and carries the article used to name it
   */

  // Inherit from creature
  Creature.call(this, data);

  this.article = data.article;
  this.mana = data.mana;
  this.manaMax = data.manaMax;

}

Monster.prototype = Object.create(Creature.prototype);
Monster.prototype.constructor = Monster;

Monster.prototype.getArticle = function() {

  /*
   * Monster.getArticle
   * Returns the article supplied with the creature reference
   */

  return this.article;

}

export { Monster };
