// main.js

import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

// Start with options
const k = kaplay({
  width: 640,
  height: 480,
  stretch: true,
  letterbox: true,
  background: [20, 20, 30],
});
//load sounds
k.loadSound("shoot", "sound/shoot_laser_02.wav");
k.loadSound("explosionSound", "sound/explosion_small_02.wav");

// Load sprites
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

// MAP shit
const MAP_WIDTH = 640;
const MAP_HEIGHT = 480;

const BG_SPEED = 40;

const background1 = k.add([k.sprite("spaceBackground"), k.pos(0, 0)]);

const background2 = k.add([k.sprite("spaceBackground"), k.pos(0, -MAP_HEIGHT)]);

// PLAYER shit
const PLAYER_SPEED = 380;
const PLAYER_SIZE = 32;
const MAX_X = MAP_WIDTH - PLAYER_SIZE;
const player = k.add([k.sprite("player"), k.area(), k.pos(300, 430), "player"]);

// ENEMY shit
const ENEMY_SIZE = 32;
const ENEMY_SPEED = 100;

function spawnEnemy() {
  k.add([
    k.sprite("enemy"),
    k.area(),
    k.pos(Math.random() * (MAP_WIDTH - ENEMY_SIZE), -ENEMY_SIZE),
    k.move(k.DOWN, ENEMY_SPEED),
    "enemy",
  ]);
}

k.onCollide("bullet", "enemy", (bullet, enemy) => {
  bullet.destroy();

  // Get the enemy's center position
  const explosionPosition = k.vec2(
    enemy.pos.x + ENEMY_SIZE / 1,
    enemy.pos.y + ENEMY_SIZE / 1,
  );

  // Create visual explosion
  createExplosion(explosionPosition);

  // Play explosion sound
  k.play("explosionSound");

  // Destroy enemy
  enemy.destroy();

  // Spawn replacement
  k.wait(1, () => {
    spawnEnemy();
  });
});

// Enemy movement and boundaries: register ONCE
k.onUpdate("enemy", (enemy) => {
  if (enemy.pos.y > MAP_HEIGHT) {
    enemy.pos.y = -ENEMY_SIZE;
    enemy.pos.x = Math.random() * (MAP_WIDTH - ENEMY_SIZE);
  }
});

// Spawn initial enemy
spawnEnemy();

k.onKeyDown("a", () => {
  player.move(-PLAYER_SPEED, 0);
  checkBoundaries();
});

k.onKeyDown("d", () => {
  player.move(PLAYER_SPEED, 0);
  checkBoundaries();
});

k.onKeyPress("space", () => {
  shoot();
});

function checkBoundaries() {
  const maxX = k.width() - PLAYER_SIZE;

  if (player.pos.x < 0) {
    player.pos.x = 0;
  }

  if (player.pos.x > maxX) {
    player.pos.x = maxX;
  }
}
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

k.onUpdate("bullet", (bullet) => {
  if (bullet.pos.y < 0) {
    bullet.destroy();
  }
});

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

k.onUpdate(() => {
  const scrollAmount = BG_SPEED * k.dt();

  background1.pos.y += scrollAmount;
  background2.pos.y += scrollAmount;

  // Reset background when it leaves the screen
  if (background1.pos.y >= MAP_HEIGHT) {
    background1.pos.y = background2.pos.y - MAP_HEIGHT;
  }

  if (background2.pos.y >= MAP_HEIGHT) {
    background2.pos.y = background1.pos.y - MAP_HEIGHT;
  }
});

// TOUCHSCREEN MOVEMENT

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
