export const ENEMY_SIZE = 32;

const ENEMY_TYPES = [
  { sprite: "enemy5", points: 75, speed: 100 },
  { sprite: "enemy9", points: 25, speed: 100 },
  { sprite: "enemy10", points: 50, speed: 100 },
];

export function createEnemy(k, MAP_WIDTH, ENEMY_SPEED, gameRoot) {
  const randomIndex = Math.floor(Math.random() * ENEMY_TYPES.length);

  const selectedEnemy = ENEMY_TYPES[randomIndex];

  const enemy = gameRoot.add([
    k.sprite(selectedEnemy.sprite),
    k.area(),
    k.pos(Math.random() * (MAP_WIDTH - ENEMY_SIZE), -ENEMY_SIZE),
    "enemy",
    k.z(0),
  ]);

  enemy.speed = selectedEnemy.speed || ENEMY_SPEED;
  enemy.enemyType = selectedEnemy.sprite;
  enemy.points = selectedEnemy.points;

  return enemy;
}
