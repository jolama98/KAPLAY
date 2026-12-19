const POWERUP_SPEED = 100;

export function dropItem(k, position, score, gameRoot) {
  if (score < 500) return;

  if (!k.chance(0.1)) return;

  const powerup = gameRoot.add([
    k.sprite("powerupDrop"),
    k.pos(position),
    k.area(),
    k.scale(1.5),
    k.move(k.DOWN, POWERUP_SPEED),
    "powerup",
    k.z(0),
  ]);

  return powerup;
}
