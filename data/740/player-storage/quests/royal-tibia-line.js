import { TravelRoutes } from "#npc/npc-travel-routes.js";

// What every captain of the line says, word for word the same on all of them
const LINE = Object.freeze({
  "success": "Set the sails!",
  "decline": "We would like to serve you some time.",
  "blocked": "First get rid of those blood stains! You are not going to ruin my vehicle!",
  "noPremium": "I'm sorry, but you need a premium account in order to travel onboard our ships.",
  "noMoney": "You don't have enough money."
});

export { TravelRoutes, LINE };
