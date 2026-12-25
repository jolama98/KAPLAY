// BULLET ENTITY

export function createBullet(k, player, PLAYER_SIZE, bulletSprite, gameRoot) {
  const bullet = gameRoot.add([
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

export function createBuddleBullet(
  k,
  player,
  PLAYER_SIZE,
  bulletSprite,
  gameRoot,
) {
  const leftBullet = gameRoot.add([
    k.pos(player.pos.x + 4, player.pos.y - 15),
    k.area(),
    k.move(k.vec2(-0.2, -0.866), 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);

  const rightBullet = gameRoot.add([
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

export function createTripleBullet(
  k,
  player,
  PLAYER_SIZE,
  bulletSprite,
  gameRoot,
) {
  const centerBullet = gameRoot.add([
    k.pos(player.pos.x + PLAYER_SIZE / 2 - 2.5, player.pos.y - 15),
    k.area(),
    k.move(k.UP, 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);

  const leftBullet = gameRoot.add([
    k.pos(player.pos.x + 4, player.pos.y - 15),
    k.area(),
    k.move(k.vec2(-0.5, -0.866), 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);

  const rightBullet = gameRoot.add([
    k.pos(player.pos.x + PLAYER_SIZE - 4, player.pos.y - 15),
    k.area(),
    k.move(k.vec2(0.5, -0.866), 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);

  k.play("shoot");

  return [centerBullet, leftBullet, rightBullet];
}
