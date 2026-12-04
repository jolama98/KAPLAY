// main.js

import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

// Start with options
const k = kaplay({
  width: 640,
  height: 480,
  background: [0, 0, 0],
});
k.loadSound("shoot", "sound/shoot_laser_02.wav");
k.loadSound("explosion", "sound/explosion_small_02.wav");

// PLAYER shit
const PLAYER_SPEED = 380;
const PLAYER_SIZE = 32;
const player = k.add([
  k.rect(PLAYER_SIZE, PLAYER_SIZE),
  k.area(),
  k.pos(300, 430),
  k.color(100, 105, 205),
  "",
]);

// MAP shit
const MAP_WIDTH = 640;
const MAP_HEIGHT = 480;
const MAX_X = MAP_WIDTH - PLAYER_SIZE;

// ENEMY shit
const ENEMY_SIZE = 32;
const ENEMY_SPEED = 100;

function spawnEnemy() {
  k.add([
    k.circle(ENEMY_SIZE / 3),
    k.area(),
    k.pos(Math.random() * (MAP_WIDTH - ENEMY_SIZE), 0),
    k.color(255, 0, 0),
    k.move(k.DOWN, ENEMY_SPEED),
    "enemy",
  ]);
}

// Collision detection: register ONCE
k.onCollide("bullet", "enemy", (bullet, enemy) => {
  bullet.destroy();
  enemy.destroy();

  k.play("explosion");

  k.wait(1, () => {
    spawnEnemy();
  });
});

// Enemy movement and boundaries: register ONCE
k.onUpdate("enemy", (enemy) => {
  if (enemy.pos.y > MAP_HEIGHT) {
    enemy.pos.y = 0;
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
  if (player.pos.x < 0) {
    player.pos.x = 0;
  }
  if (player.pos.x > MAX_X) {
    player.pos.x = MAX_X;
  }
}

function shoot() {
  k.add([
    k.rect(5, 20),
    k.pos(player.pos.x + PLAYER_SIZE / 2 - 2.5, player.pos.y - 15),
    k.color(255, 255, 255),
    k.area(),
    k.move(k.UP, 600),
    "bullet",
  ]);
  k.play("shoot");
}

k.onUpdate("bullet", (bullet) => {
  if (bullet.pos.y < 0) {
    bullet.destroy();
  }
});
