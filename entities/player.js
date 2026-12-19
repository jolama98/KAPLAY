// PLAYER ENTITY

export const PLAYER_SIZE = 32;

export function createPlayer(k, MAP_WIDTH, MAP_HEIGHT, gameRoot) {
  const player = gameRoot.add([
    k.sprite("player"),
    k.area(),
    k.pos((MAP_WIDTH - PLAYER_SIZE) / 2, MAP_HEIGHT - 80),
    "player",
    k.z(0),
  ]);

  return player;
}
