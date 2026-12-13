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
  const dubble = k.add([
    k.pos(player.pos.x + PLAYER_SIZE / 2 - 2.5, player.pos.y - 15),
    k.area(),
    k.move(k.UP, 600),
    k.sprite(bulletSprite),
    "dubble",
    k.z(0),
  ]);
  k.play("shoot");
  return dubble;
}
