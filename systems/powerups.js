const POWERUP_SPEED = 100;

export function dropItem(k, position, score, gameRoot) {
  if (score < 500) return;

  if (!k.chance(0.2)) return;

  const roll = Math.random();

  let sprite;
  let tag;

  if (roll < 0.5) {
    sprite = "powerupDrop";
    tag = "powerup";
  } else if (roll < 0.75) {
    sprite = "healthPowerup";
    tag = "healthPowerup";
  } else {
    sprite = "shieldPowerup";
    tag = "shieldPowerup";
  }

  console.log("POWER-UP DROP:", sprite);

  return gameRoot.add([
    k.sprite(sprite),
    k.pos(position),
    k.area(),
    k.scale(1.5),
    k.move(k.DOWN, POWERUP_SPEED),
    tag,
    k.z(0),
  ]);
}
