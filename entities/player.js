export const PLAYER_SIZE = 32;

export const SHIP_STATS = {
  ship2: {
    name: "INTERCEPTOR",
    health: 50,
    movementSpeed: 220,
    fireRate: 0.8,
  },

  ship3: {
    name: "VANGUARD",
    health: 75,
    movementSpeed: 320,
    fireRate: 0.5,
  },

  ship4: {
    name: "DESTROYER",
    health: 100,
    movementSpeed: 420,
    fireRate: 0.3,
  },
};

export function createPlayer(
  k,
  MAP_WIDTH,
  MAP_HEIGHT,
  gameRoot,
  selectedShip = "ship2",
) {
  const stats = SHIP_STATS[selectedShip] || SHIP_STATS.ship2;

  const player = gameRoot.add([
    k.sprite(selectedShip),
    k.area(),
    k.pos((MAP_WIDTH - PLAYER_SIZE) / 2, MAP_HEIGHT - 80),
    "player",
    k.z(0),
  ]);

  // SHIP ATTRIBUTES
  player.shipName = stats.name;
  player.maxHealth = stats.health;
  player.movementSpeed = stats.movementSpeed;
  player.fireRate = stats.fireRate;

  return player;
}
