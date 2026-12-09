import CONST from "#const/constants.json" with { "type": "json" };

// Grape, bread, roll, cheese, apple, meat and ham
const FOODS = [ 2681, 2689, 2690, 2696, 2674, 2666, 2671 ];

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: creates one or two random food items and
   * adds them to the source inventory (or drops them when there is no room)
   */

  let count = Number.prototype.random(1, 2);

  for(let i = 0; i < count; i++) {
    source.addThing(gameServer.database.createThing(FOODS.random()));
  }

  gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return true;

}
