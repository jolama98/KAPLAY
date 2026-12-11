import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

// ======================================
// KAPLAY INITIALIZATION
// ======================================

const k = kaplay({
  width: 480,
  height: 854,
  stretch: true,
  letterbox: true,
  background: [20, 20, 30],
});

// ======================================
// GAME WORLD
// ======================================

const MAP_WIDTH = 480;
const MAP_HEIGHT = 854;

const BG_SPEED = 40;

const PLAYER_SPEED = 380;
const PLAYER_SIZE = 32;

const ENEMY_SIZE = 32;
const ENEMY_SPEED = 100;

// ======================================
// LOAD SOUNDS
// ======================================

k.loadSound("shoot", "sound/shoot_laser_02.wav");
k.loadSound("explosionSound", "sound/explosion_small_02.wav");

// ======================================
// LOAD SPRITES
// ======================================

k.loadSprite("spaceBackground", "assets/backgrounds/1.png");
k.loadSprite("player", "assets/ships/2.png");
k.loadSprite("enemy", "assets/ships/9.png");
k.loadSprite("boss", "assets/ships/8.png");
k.loadSprite("bullet", "assets/shots/1.png");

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

// ======================================
// BACKGROUND
// ======================================

// Assumes the background image is 640 x 480.
// Scale uniformly to cover the portrait world.

const BG_SCALE = MAP_HEIGHT / 480;
const BG_WIDTH = 640 * BG_SCALE;
const BG_X = (MAP_WIDTH - BG_WIDTH) / 2;

const background1 = k.add([
  k.sprite("spaceBackground"),
  k.pos(BG_X, 0),
  k.scale(BG_SCALE),
]);

const background2 = k.add([
  k.sprite("spaceBackground"),
  k.pos(BG_X, -MAP_HEIGHT),
  k.scale(BG_SCALE),
]);

// ======================================
// PLAYER
// ======================================

const player = k.add([
  k.sprite("player"),
  k.area(),
  k.pos((MAP_WIDTH - PLAYER_SIZE) / 2, MAP_HEIGHT - 80),
  "player",
]);

// ======================================
// PLAYER BOUNDARIES
// ======================================

function checkBoundaries() {
  const maxX = MAP_WIDTH - PLAYER_SIZE;

  if (player.pos.x < 0) {
    player.pos.x = 0;
  }

  if (player.pos.x > maxX) {
    player.pos.x = maxX;
  }
}

// ======================================
// KEYBOARD MOVEMENT
// ======================================

k.onKeyDown("a", () => {
  player.move(-PLAYER_SPEED, 0);
  checkBoundaries();
});

k.onKeyDown("d", () => {
  player.move(PLAYER_SPEED, 0);
  checkBoundaries();
});

// ======================================
// TOUCHSCREEN MOVEMENT
// ======================================

let touchMoving = false;

k.onTouchStart((pos) => {
  touchMoving = true;

  player.pos.x = pos.x - PLAYER_SIZE / 2;

  checkBoundaries();
});

k.onTouchMove((pos) => {
  if (!touchMoving) return;

  player.pos.x = pos.x - PLAYER_SIZE / 2;

  checkBoundaries();
});

k.onTouchEnd(() => {
  touchMoving = false;
});

// ======================================
// SHOOTING
// ======================================

function shoot() {
  k.add([
    k.pos(player.pos.x + PLAYER_SIZE / 2 - 2.5, player.pos.y - 15),
    k.area(),
    k.move(k.UP, 600),
    k.sprite("bullet"),
    "bullet",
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

// ======================================
// ENEMIES
// ======================================

function spawnEnemy() {
  k.add([
    k.sprite("enemy"),
    k.area(),
    k.pos(Math.random() * (MAP_WIDTH - ENEMY_SIZE), -ENEMY_SIZE),
    k.move(k.DOWN, ENEMY_SPEED),
    "enemy",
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

// ======================================
// EXPLOSIONS
// ======================================

function createExplosion(position) {
  const explosion = k.add([
    k.sprite("explosionSprite"),
    k.pos(position),
    k.anchor("center"),
    k.scale(1),
  ]);

  explosion.play("bust", {
    onEnd: () => {
      explosion.destroy();
    },
  });
}

// ======================================
// COLLISIONS
// ======================================

k.onCollide("bullet", "enemy", (bullet, enemy) => {
  bullet.destroy();

  const explosionPosition = k.vec2(
    enemy.pos.x + ENEMY_SIZE / 2,
    enemy.pos.y + ENEMY_SIZE / 2,
  );

  createExplosion(explosionPosition);

  k.play("explosionSound");

  enemy.destroy();

  k.wait(1, () => {
    spawnEnemy();
  });
});

// ======================================
// BACKGROUND SCROLLING
// ======================================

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
