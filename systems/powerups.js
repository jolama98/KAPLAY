// POWERUP SYSTEM

// ITEM DROP

export function dropItem(position) {
  // 30% chance to drop an item
  if (!k.chance(1)) return;

  k.add([
    k.sprite("powerup"),
    k.pos(position),
    k.area(),
    k.scale(1.5),
    k.move(k.DOWN, ENEMY_SPEED),
    "powerup",
    k.z(0),
  ]);
  return dropItem;
}
