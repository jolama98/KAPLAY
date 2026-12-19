import { createPlayer, PLAYER_SIZE } from "../entities/player.js";
import { createEnemy, ENEMY_SIZE } from "../entities/enemy.js";
import {
  createBullet,
  createBuddleBullet,
  createTripleBullet,
} from "../entities/bullet.js";

import { setupCollisions } from "../systems/collisions.js";
import { createExplosion } from "../systems/effects.js";
import { dropItem } from "../systems/powerups.js";

import { createHUD } from "../ui/hub.js";

export function createGameScene(k, state) {
  // GAME SETTINGS
  const MAP_WIDTH = 480;
  const MAP_HEIGHT = 854;

  const PLAYER_SPEED = 380;
  const ENEMY_SPEED = 100;
  const BG_SPEED = 40;

  // GAME WORLD
  const gameRoot = k.add([k.pos(240, 0)]);

  // PLAYER
  const player = createPlayer(
    k,
    MAP_WIDTH,
    MAP_HEIGHT,
    gameRoot,
    state.selectedShip || "ship2",
  );

  // HUD
  const hud = createHUD(k, state.playerHealth);

  // SCORE
  function addScore(points) {
    state.addScore(points);
    hud.scoreText.text = `Score: ${state.score}`;
  }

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

  // PLAYER MOVEMENT
  k.onKeyDown("a", () => {
    if (state.gameOver) return;

    player.move(-PLAYER_SPEED, 0);
    checkBoundaries();
  });

  k.onKeyDown("d", () => {
    if (state.gameOver) return;

    player.move(PLAYER_SPEED, 0);
    checkBoundaries();
  });

  // SHOOTING

  function shoot() {
    if (state.gameOver) return;

    if (state.currentWeapon === "standard") {
      createBullet(k, player, PLAYER_SIZE, "bullet", gameRoot);
    }

    if (state.currentWeapon === "double") {
      createBuddleBullet(k, player, PLAYER_SIZE, "doubleBullet", gameRoot);
    }

    if (state.currentWeapon === "triple") {
      createTripleBullet(k, player, PLAYER_SIZE, "tripleBullet", gameRoot);
    }
  }

  // POWER-UP TIMER AND HUD
  k.onUpdate(() => {
    if (state.gameOver) return;

    state.tickPowerup(k.dt());

    const percentage =
      state.maxPowerupTime > 0 ? state.powerupTime / state.maxPowerupTime : 0;

    hud.powerupBar.width = 160 * percentage;

    hud.powerupText.text =
      state.powerupTime > 0 ? `${state.powerupTime.toFixed(1)}s` : "INACTIVE";

    // WEAPON INDICATOR
    hud.weaponText.text =
      state.currentWeapon === "standard"
        ? "STANDARD"
        : state.currentWeapon === "double"
          ? "DOUBLE ROCKETS"
          : "TRIPLE SHOT";

    // UPGRADE PROGRESS
    hud.systemText.text = `UPGRADES: ${state.powerupsCollected}/10`;
  });

  k.onKeyPress("space", shoot);

  // TOUCH CONTROLS
  let isTouching = false;
  let canShoot = true;

  k.onTouchStart(() => {
    isTouching = true;
  });

  k.onTouchEnd(() => {
    isTouching = false;
  });

  k.onTouchMove((pos) => {
    if (isTouching && !state.gameOver) {
      player.pos.x = pos.x - 240 - PLAYER_SIZE / 2;
      checkBoundaries();
    }
  });

  k.onUpdate(() => {
    if (state.gameOver) return;

    state.tickPowerup(k.dt());

    const percentage =
      state.maxPowerupTime > 0 ? state.powerupTime / state.maxPowerupTime : 0;

    hud.powerupBar.width = 160 * percentage;

    hud.powerupText.text =
      state.powerupTime > 0 ? `${state.powerupTime.toFixed(1)}s` : "INACTIVE";

    hud.weaponText.text =
      state.currentWeapon === "standard"
        ? "STANDARD"
        : state.score >= 2000
          ? "TRIPLE SHOT"
          : "DOUBLE SHOT";
  });

  // BULLET CLEANUP
  k.onUpdate("bullet", (bullet) => {
    if (bullet.pos.y < 0) {
      bullet.destroy();
    }
  });

  // ENEMY SPAWNING
  function spawnEnemy() {
    if (state.gameOver) return;

    createEnemy(k, MAP_WIDTH, ENEMY_SPEED, gameRoot);
  }

  function spawnEnemyLoop() {
    if (state.gameOver) return;

    spawnEnemy();

    k.wait(k.rand(1, 3), spawnEnemyLoop);
  }

  spawnEnemyLoop();

  // PLAYER DAMAGE FLASH
  function flashPlayer() {
    let flashes = 0;

    function flash() {
      if (flashes >= 6) {
        player.color = k.rgb(255, 255, 255);
        return;
      }

      player.color =
        flashes % 2 === 0 ? k.rgb(255, 0, 0) : k.rgb(255, 255, 255);

      flashes++;

      k.wait(0.15, flash);
    }

    flash();
  }

  // COLLISIONS
  setupCollisions(k, {
    spawnEnemy,

    createExplosion: (k, position) => {
      createExplosion(k, position, gameRoot);
    },

    dropItem: (k, position, score) => {
      dropItem(k, position, score, gameRoot);
    },

    ENEMY_SIZE,

    playerHealth: state.playerHealth,
    addScore,
    getScore: () => state.score,

    setPlayerHealth: (value) => {
      state.setHealth(value);
    },

    playerHealthText: hud.playerHealthText,
    healthBar: hud.healthBar,

    flashPlayer,

    activatePowerup: (seconds) => {
      state.activatePowerup(seconds);
    },

    setGameOver: () => {
      state.setGameOver();
    },

    gameRoot,
    isGameOver: () => state.gameOver,
  });

  // ENEMY MOVEMENT / DIFFICULTY
  k.onUpdate("enemy", (enemy) => {
    if (state.gameOver) return;

    const speedMultiplier = state.score >= 5000 ? 1.5 : 1;

    enemy.pos.y += enemy.speed * speedMultiplier * k.dt();

    if (enemy.pos.y > MAP_HEIGHT) {
      enemy.pos.y = -ENEMY_SIZE;

      enemy.pos.x = Math.random() * (MAP_WIDTH - ENEMY_SIZE);
    }
  });

  // BACKGROUND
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

  return {
    player,
    gameRoot,
    hud,
    spawnEnemy,
    shoot,
  };
}
