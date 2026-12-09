const ImageLoader = function() {

  /*
   * Class ImageLoader
   * Wrapper for a loader for .png spritesheets
   */

  // These are background slots
  this.spriteSheetSlots = Object.assign(new Image(), { "src": "/png/slots/slots.png" });
  this.minimapIcons = Object.assign(new Image(), { "src": "/png/minimap/grid.png" });

}

// Slot backgrounds are drawn larger than the SPRITE_SIZE item they frame
ImageLoader.SLOT_SIZE = 34;

// Ordered following the sprite sheet
ImageLoader.ARMOR = 0;
ImageLoader.BACKPACK = 1;
ImageLoader.BOOTS = 2;
ImageLoader.HELMET = 3;
ImageLoader.KEY = 4;
ImageLoader.ITEM = 5;
ImageLoader.LEFT = 6;
ImageLoader.LEGS = 7;
ImageLoader.NECKLACE = 8;
ImageLoader.QUIVER = 9;
ImageLoader.RIGHT = 10;
ImageLoader.RING = 11;
ImageLoader.MAILBOX = 12;

ImageLoader.prototype.getSlot = function(which) {

  /*
   * ImageLoader.getSlot
   * Returns the sprite sheet and, x, y as ordered
   */

  // We can divide and mod because of the order
  let src = this.spriteSheetSlots;
  let x = ImageLoader.SLOT_SIZE * Math.floor(which % 4);
  let y = ImageLoader.SLOT_SIZE * Math.floor(which / 4);

  return new Object({ src, x, y });

}

export { ImageLoader };
