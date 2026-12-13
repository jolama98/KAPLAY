const POWERUP_SPEED = 100;

export function dropItem(k, position) {
  // 30% chance to drop an item
  if (!k.chance(0.3)) return;

  k.add([
    k.sprite("powerup"),
    k.pos(position),
    k.area(),
    k.scale(1.5),
    k.move(k.DOWN, POWERUP_SPEED),
    "powerup",
    k.z(0),
  ]);
}
