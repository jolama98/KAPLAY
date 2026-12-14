// BULLET ENTITY
export function createBullet(k, player, PLAYER_SIZE, bulletSprite) {
  const bullet = k.add([
    k.pos(player.pos.x + PLAYER_SIZE / 2 - 2.5, player.pos.y - 15),
    k.area(),
    k.move(k.UP, 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);
  k.play("shoot");
  return bullet;
}

export function createBuddleBullet(k, player, PLAYER_SIZE, bulletSprite) {
  // LEFT BULLET
  const leftBullet = k.add([
    k.pos(player.pos.x + 4, player.pos.y - 15),
    k.area(),
    k.move(k.vec2(-0.2, -0.866), 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);

  // RIGHT BULLET
  const rightBullet = k.add([
    k.pos(player.pos.x + PLAYER_SIZE - 4, player.pos.y - 15),
    k.area(),
    k.move(k.vec2(0.2, -0.866), 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);

  k.play("shoot");

  return [leftBullet, rightBullet];
}
