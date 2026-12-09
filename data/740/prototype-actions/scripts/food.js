import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { Condition } from "#combat/condition.js";

// Food units that each item is worth; the configured factor converts these to seconds
const lookup = new Map([
  [2362, {"duration": 5, "text": "Crunch."}], // carrot
  [2666, {"duration": 15, "text": "Munch."}], // meat
  [2667, {"duration": 12, "text": "Munch."}], // fish
  [2668, {"duration": 10, "text": "Mmmm."}], // salmon
  [2669, {"duration": 17, "text": "Munch."}], // northern pike
  [2670, {"duration": 4, "text": "Gulp."}], // shrimp
  [2671, {"duration": 30, "text": "Chomp."}], // ham
  [2672, {"duration": 60, "text": "Chomp."}], // dragon ham
  [2673, {"duration": 5, "text": "Yum."}], // pear
  [2674, {"duration": 6, "text": "Yum."}], // red apple
  [2675, {"duration": 13, "text": "Yum."}], // orange
  [2676, {"duration": 8, "text": "Yum."}], // banana
  [2677, {"duration": 1, "text": "Yum."}], // blueberry
  [2678, {"duration": 18, "text": "Slurp."}], // coconut
  [2679, {"duration": 1, "text": "Yum."}], // cherry
  [2680, {"duration": 2, "text": "Yum."}], // strawberry
  [2681, {"duration": 9, "text": "Yum."}], // grapes
  [2682, {"duration": 20, "text": "Yum."}], // melon
  [2683, {"duration": 17, "text": "Munch."}], // pumpkin
  [2684, {"duration": 5, "text": "Crunch."}], // carrot
  [2685, {"duration": 6, "text": "Munch."}], // tomato
  [2686, {"duration": 9, "text": "Crunch."}], // corncob
  [2687, {"duration": 2, "text": "Crunch."}], // cookie
  [2688, {"duration": 2, "text": "Munch."}], // candy cane
  [2689, {"duration": 10, "text": "Crunch."}], // bread
  [2690, {"duration": 3, "text": "Crunch."}], // roll
  [2691, {"duration": 8, "text": "Crunch."}], // brown bread
  [2695, {"duration": 6, "text": "Gulp."}], // egg
  [2696, {"duration": 9, "text": "Smack."}], // cheese
  [2787, {"duration": 9, "text": "Munch."}], // white mushroom
  [2788, {"duration": 4, "text": "Munch."}], // red mushroom
  [2789, {"duration": 22, "text": "Munch."}], // brown mushroom
  [2790, {"duration": 30, "text": "Munch."}], // orange mushroom
  [2791, {"duration": 9, "text": "Munch."}], // wood mushroom
  [2792, {"duration": 6, "text": "Munch."}], // dark mushroom
  [2793, {"duration": 12, "text": "Munch."}], // some mushrooms
  [2794, {"duration": 3, "text": "Munch."}], // some mushrooms
  [2795, {"duration": 36, "text": "Munch."}], // fire mushroom
  [2796, {"duration": 5, "text": "Munch."}] // green mushroom
])

export default function onUse(player, item, toWhere, toIndex) {

  /*
   * onUse
   * Handles use of food items
   */

  const MAX_DURATION = 1200;

  // Does not exist
  if(!lookup.has(item.id)) {
    return false;
  }

  let { duration, text } = lookup.get(item.id);
  duration = duration * CONFIG.WORLD.FOOD_DURATION_FACTOR;

  if(player.hasCondition(CONST.CONDITION.FOOD)) {
    let condition = player.conditionHandler.getCondition(CONST.CONDITION.FOOD);

    if(condition.getTicks() + duration >= MAX_DURATION) {
      return player.sendCancelMessage("You are full.");
    }
  }

  // Extend the food condition
  player.addCondition(new Condition(CONST.CONDITION.FOOD, duration, 1000));
  player.speechHandler.emote(text, CONST.COLOR.ORANGE);

  item.consume(1);

}
