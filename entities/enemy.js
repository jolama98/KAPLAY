// ENEMIES
export const ENEMY_SIZE = 32;

export function createEnemy(k, MAP_WIDTH, ENEMY_SPEED, gameRoot) {
  const enemy = gameRoot.k.add([
    k.sprite("enemy"),
    k.area({
      shape: new k.Rect(k.vec2(8, 8), 30, 6),
    }),
    k.pos(Math.random() * (MAP_WIDTH - ENEMY_SIZE), -ENEMY_SIZE),
    k.move(k.DOWN, ENEMY_SPEED),
    "enemy",
    k.z(0),
  ]);
  return enemy;
}
