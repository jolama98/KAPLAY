import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

// import { createStartScene } from "./scenes/start.js";
// import { createGameScene } from "./scenes/game.js";
// import { createPauseScene } from "./scenes/pause.js";
// import { createGameOverScene } from "./scenes/gameover.js";
import { createGameState } from "./systems/gameState.js";
import { createExplosion } from "./systems/effects.js";
import { createHUD } from "./ui/hub.js";
import { createPlayer, PLAYER_SIZE } from "./entities/player.js";
import { dropItem } from "./systems/powerups.js";
import { createEnemy, ENEMY_SIZE } from "./entities/enemy.js";
import { createBullet } from "./entities/bullet.js";
import { createBuddleBullet } from "./entities/bullet.js";

import { setupCollisions } from "./systems/collisions.js";
// KAPLAY INITIALIZATION

const k = kaplay({
  width: 480,
  height: 854,
  stretch: true,
  letterbox: true,
  background: [20, 20, 30],
});
const state = createGameState();
console.log("KAPLAY INITIALIZED");
let gameOver = false;
// GAME WORLD

const MAP_WIDTH = 480;
const MAP_HEIGHT = 854;

const BG_SPEED = 40;

const PLAYER_SPEED = 380;

const ENEMY_SPEED = 100;

let playerHealth = 100;
let bulletSprite = "bullet";
let currentWeapon = "standard";
const hud = createHUD(k, playerHealth);

let score = 0;

function addScore(points) {
  score += points;
  hud.scoreText.text = `Score: ${score}`;
}

// LOAD SOUNDS

k.loadSound("shoot", "sound/shoot_laser_02.wav");
k.loadSound("explosionSound", "sound/explosion_small_02.wav");
k.loadSound("bigExplosionSound", "sound/death.wav");
k.loadSound("playerHit", "sound/dark-shoot.wav");

// LOAD SPRITES

k.loadSprite("spaceBackground", "assets/backgrounds/1.png");
k.loadSprite("player", "assets/ships/2.png");
k.loadSprite("enemy", "assets/ships/9.png");
k.loadSprite("boss", "assets/ships/8.png");
k.loadSprite("bullet", "assets/shots/1.png");
k.loadSprite("doubleBullet", "assets/items/rocket-1.png");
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

const gameRoot = k.add([]);

const player = createPlayer(k, MAP_WIDTH, MAP_HEIGHT, gameRoot);

// BACKGROUND

// Assumes the background image is 640 x 480.
// Scale uniformly to cover the portrait world.

const BG_SCALE = MAP_HEIGHT / 480;
const BG_WIDTH = 640 * BG_SCALE;
const BG_X = (MAP_WIDTH - BG_WIDTH) / 2;

const background1 = gameRoot.add([
  k.sprite("spaceBackground"),
  k.pos(BG_X, 0),
  k.scale(BG_SCALE),
  k.z(-10),
]);

const background2 = gameRoot.add([
  k.sprite("spaceBackground"),
  k.pos(BG_X, -MAP_HEIGHT),
  k.scale(BG_SCALE),
  k.z(-10),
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

// Player heath

function setPlayerHealth(value) {
  playerHealth = value;
}

function setGameOver() {
  gameOver = true;
}

function setWeapon(weapon) {
  currentWeapon = weapon;
}

// KEYBOARD MOVEMENT

k.onKeyDown("a", () => {
  player.move(-PLAYER_SPEED, 0);
  checkBoundaries();
});

k.onKeyDown("d", () => {
  player.move(PLAYER_SPEED, 0);
  checkBoundaries();
});

function shoot() {
  if (gameOver) return;

  if (currentWeapon === "standard") {
    createBullet(k, player, PLAYER_SIZE, bulletSprite, gameRoot);
  }

  if (currentWeapon === "double") {
    createBuddleBullet(k, player, PLAYER_SIZE, "doubleBullet", gameRoot);
  }
}

k.onKeyPress("space", () => {
  shoot();
});

// Detect touch input

let isTouching = false;
let canShoot = true;

k.onTouchStart(() => {
  isTouching = true;
});

k.onTouchEnd(() => {
  isTouching = false;
});

k.onUpdate(() => {
  if (isTouching && canShoot) {
    shoot();
    canShoot = false;

    wait(0.3, () => {
      canShoot = true;
    });
  }
});

k.onTouchMove((pos) => {
  if (isTouching) {
    player.pos.x = pos.x - PLAYER_SIZE / 2;
    checkBoundaries();
  }
});

// Remove bullets outside the screen

k.onUpdate("bullet", (bullet) => {
  if (bullet.pos.y < 0) {
    bullet.destroy();
  }
});

// ENEMY SPAWNING

function spawnEnemy() {
  if (gameOver) return;

  createEnemy(k, MAP_WIDTH, ENEMY_SPEED, gameRoot);
}

function spawnEnemyLoop() {
  if (gameOver) return;

  spawnEnemy();

  k.wait(k.rand(1, 3), () => {
    spawnEnemyLoop();
  });
}

spawnEnemyLoop();

// Collisions

// PLAYER DAMAGE FLASH

function flashPlayer() {
  let flashes = 0;

  function flash() {
    if (flashes >= 6) {
      player.color = k.rgb(255, 255, 255);
      return;
    }

    player.color = flashes % 2 === 0 ? k.rgb(255, 0, 0) : k.rgb(255, 255, 255);

    flashes++;

    k.wait(0.15, flash);
  }

  flash();
}

setupCollisions(k, {
  spawnEnemy,
  setGameOver,
  addScore,
  getScore: () => score,
  ENEMY_SIZE,

  playerHealth,
  setPlayerHealth,
  playerHealthText: hud.playerHealthText,
  healthBar: hud.healthBar,

  flashPlayer,

  gameRoot,
  isGameOver: () => gameOver,

  createExplosion: (k, position, gameRoot) => {
    createExplosion(k, position, gameRoot);
  },

  dropItem: (k, position, score, gameRoot) => {
    dropItem(k, position, score, gameRoot);
  },

  setBulletSprite: (sprite) => {
    bulletSprite = sprite;
  },

  setWeapon: (weapon) => {
    currentWeapon = weapon;
  },
});

k.onUpdate("enemy", (enemy) => {
  if (enemy.pos.y > MAP_HEIGHT) {
    enemy.pos.y = -ENEMY_SIZE;

    enemy.pos.x = Math.random() * (MAP_WIDTH - ENEMY_SIZE);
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
