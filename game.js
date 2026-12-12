import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

// KAPLAY INITIALIZATION

const k = kaplay({
  width: 480,
  height: 854,
  stretch: true,
  letterbox: true,
  background: [20, 20, 30],
});

console.log("KAPLAY INITIALIZED");

// GAME WORLD

const MAP_WIDTH = 480;
const MAP_HEIGHT = 854;

const BG_SPEED = 40;

const PLAYER_SPEED = 380;
const PLAYER_SIZE = 32;

const ENEMY_SIZE = 32;
const ENEMY_SPEED = 100;

let playerHealth = 100;
let bulletSprite = "bullet";

// LOAD SOUNDS

k.loadSound("shoot", "sound/shoot_laser_02.wav");
k.loadSound("explosionSound", "sound/explosion_small_02.wav");

// LOAD SPRITES

k.loadSprite("spaceBackground", "assets/backgrounds/1.png");
k.loadSprite("player", "assets/ships/2.png");
k.loadSprite("enemy", "assets/ships/9.png");
k.loadSprite("boss", "assets/ships/8.png");
k.loadSprite("bullet", "assets/shots/1.png");
k.loadSprite("powerup", "assets/items/rocket-1.png");

k.loadSprite("explosionSprite", "assets/effects/fx-1.png", {
  sliceX: 6,
  sliceY: 1,
  anims: {
    bust: {
      from: 0,
      to: 5,
      loop: false,
      speed: 18,
    },
  },
});

// BACKGROUND

// Assumes the background image is 640 x 480.
// Scale uniformly to cover the portrait world.

const BG_SCALE = MAP_HEIGHT / 480;
const BG_WIDTH = 640 * BG_SCALE;
const BG_X = (MAP_WIDTH - BG_WIDTH) / 2;

const background1 = k.add([
  k.sprite("spaceBackground"),
  k.pos(BG_X, 0),
  k.scale(BG_SCALE),
  k.z(-10),
]);

const background2 = k.add([
  k.sprite("spaceBackground"),
  k.pos(BG_X, -MAP_HEIGHT),
  k.scale(BG_SCALE),
  k.z(-10),
]);

// PLAEYER HEALTH
const playerHealthText = k.add([
  k.text(`Health: ${playerHealth}`, { size: 20 }),
  k.pos(20, 10),
  k.fixed(),
  k.color(0, 255, 0),
  k.z(100),
]);

const healthBarBackground = k.add([
  k.rect(160, 14),
  k.pos(20, 50),
  k.color(70, 70, 70),
  k.fixed(),
  k.z(100),
]);

const healthBar = k.add([
  k.rect(160, 14),
  k.pos(20, 50),
  k.color(50, 220, 100),
  k.fixed(),
  k.z(101),
]);
// PLAYER BOUNDARIES

function checkBoundaries() {
  const maxX = MAP_WIDTH - PLAYER_SIZE;

  if (player.pos.x < 0) {
    player.pos.x = 0;
  }

  if (player.pos.x > maxX) {
    player.pos.x = maxX;
  }
}

// PLAYER

const player = k.add([
  k.sprite("player"),
  k.area(),
  k.pos((MAP_WIDTH - PLAYER_SIZE) / 2, MAP_HEIGHT - 80),
  "player",
  k.z(0),
]);

// KEYBOARD MOVEMENT

k.onKeyDown("a", () => {
  player.move(-PLAYER_SPEED, 0);
  checkBoundaries();
});

k.onKeyDown("d", () => {
  player.move(PLAYER_SPEED, 0);
  checkBoundaries();
});

// // TOUCHSCREEN TEST

// k.onTouchStart((pos, touch) => {
//   console.log("TOUCH START:", pos, touch);

//   player.pos.x = pos.x - PLAYER_SIZE / 2;
//   checkBoundaries();
// });

// k.onTouchMove((pos, touch) => {
//   console.log("TOUCH MOVE:", pos);

//   player.pos.x = pos.x - PLAYER_SIZE / 2;
//   checkBoundaries();
// });

// k.onTouchEnd((pos, touch) => {
//   console.log("TOUCH END");
// });

// SHOOTING

function shoot() {
  k.add([
    k.pos(player.pos.x + PLAYER_SIZE / 2 - 2.5, player.pos.y - 15),
    k.area(),
    k.move(k.UP, 600),
    k.sprite(bulletSprite),
    "bullet",
    k.z(0),
  ]);

  k.play("shoot");
}

k.onKeyPress("space", () => {
  shoot();
});

// Remove bullets outside the screen

k.onUpdate("bullet", (bullet) => {
  if (bullet.pos.y < 0) {
    bullet.destroy();
  }
});

// ITEM DROP

function dropItem(position) {
  // 30% chance to drop an item
  if (!k.chance(1)) return;

  k.add([
    k.sprite("powerup"),
    k.pos(position),
    k.area(),
    k.scale(1.5),
    k.move(k.DOWN, ENEMY_SPEED),
    "powerup",
    k.z(0),
  ]);
}

// ENEMIES

function spawnEnemy() {
  k.add([
    k.sprite("enemy"),
    k.area({
      shape: new k.Rect(k.vec2(8, 8), 26, 6),
    }),
    k.pos(Math.random() * (MAP_WIDTH - ENEMY_SIZE), -ENEMY_SIZE),
    k.move(k.DOWN, ENEMY_SPEED),
    "enemy",
    k.z(0),
  ]);
}

// Spawn first enemy

spawnEnemy();

// Keep enemies inside the vertical game loop

k.onUpdate("enemy", (enemy) => {
  if (enemy.pos.y > MAP_HEIGHT) {
    enemy.pos.y = -ENEMY_SIZE;

    enemy.pos.x = Math.random() * (MAP_WIDTH - ENEMY_SIZE);
  }
});

// EXPLOSIONS

function createExplosion(position) {
  const explosion = k.add([
    k.sprite("explosionSprite"),
    k.pos(position),
    k.anchor("center"),
    k.scale(1.5),
  ]);

  explosion.play("bust", {
    onEnd: () => {
      explosion.destroy();
    },
  });
}

// COLLISIONS_FLASHES

function flashPlayer() {
  let flashes = 0;

  k.loop(0.15, () => {
    if (flashes >= 6) {
      player.color = k.rgb(255, 255, 255);
      return;
    }

    if (flashes % 2 === 0) {
      player.color = k.rgb(255, 0, 0);
    } else {
      player.color = k.rgb(255, 255, 255);
    }

    flashes++;
  });
}
// COLLISIONS

k.onCollide("player", "powerup", (player, item) => {
  console.log("Power-up collected!");
  k.destroy(item);

  bulletSprite = "powerup"; // Change the bullet sprite to the power-up sprite
});

k.onCollide("bullet", "enemy", (bullet, enemy) => {
  bullet.destroy();

  const explosionPosition = k.vec2(
    enemy.pos.x + ENEMY_SIZE / 2,
    enemy.pos.y + ENEMY_SIZE / 2,
  );

  createExplosion(explosionPosition);

  k.play("explosionSound");
  dropItem(enemy.pos);

  enemy.destroy();

  k.wait(1, () => {
    spawnEnemy();
  });
});

k.onCollide("player", "enemy", (player, enemy) => {
  flashPlayer();
  k.shake(50); // Shake intensity
  playerHealthText.text = `Health: ${playerHealth - 25}`;
  healthBar.width = (playerHealth - 25) * 1.6; // Update health bar width
  playerHealth -= 25;
  if (playerHealth < 1) {
    const explosionPosition = k.vec2(
      enemy.pos.x + ENEMY_SIZE / 3,
      enemy.pos.y + ENEMY_SIZE / 3,
    );
    createExplosion(explosionPosition);
    k.play("explosionSound");
    player.destroy();
  }
});
// BACKGROUND SCROLLING

k.onUpdate(() => {
  const scrollAmount = BG_SPEED * k.dt();

  background1.pos.y += scrollAmount;
  background2.pos.y += scrollAmount;

  if (background1.pos.y >= MAP_HEIGHT) {
    background1.pos.y = background2.pos.y - MAP_HEIGHT;
  }

  if (background2.pos.y >= MAP_HEIGHT) {
    background2.pos.y = background1.pos.y - MAP_HEIGHT;
  }
});
