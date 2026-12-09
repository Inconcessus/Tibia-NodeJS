import { Container } from "#items/container.js";

export default function useCrateTree(player, tree) {

  /*
   * useCrateTree
   * The first use hollows the tree into a container of three crates; after that it opens as any container
   */

  const CRATE = 1739;

  let hollow = new Container(tree.getId(), 3);

  for(let i = 0; i < 3; i++) {
    hollow.pushThing(gameServer.database.createThing(CRATE));
  }

  tree.replace(hollow);
  hollow.handleUse(player);

}
