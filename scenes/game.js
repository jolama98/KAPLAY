import { createPlayer, PLAYER_SIZE } from "../entities/player.js";
import { createEnemy, ENEMY_SIZE } from "../entities/enemy.js";
import { createPauseScene } from "./pause.js";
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

  state.playerHealth = player.maxHealth;

  // HUD
  const hud = createHUD(k, state.playerHealth, state);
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
    if (state.gameOver || state.paused) return;

    player.move(-player.movementSpeed, 0);
    checkBoundaries();
  });

  k.onKeyDown("d", () => {
    if (state.gameOver || state.paused) return;

    player.move(player.movementSpeed, 0);
    checkBoundaries();
  });

  // SHOOTING
  let fireCooldown = 0;

  function shoot() {
    if (state.gameOver || state.paused) return;

    if (state.currentWeapon === "standard") {
      createBullet(k, player, PLAYER_SIZE, "bullet", gameRoot);
    } else if (state.currentWeapon === "double") {
      createBuddleBullet(k, player, PLAYER_SIZE, "doubleBullet", gameRoot);
    } else if (state.currentWeapon === "triple") {
      createTripleBullet(k, player, PLAYER_SIZE, "tripleBullet", gameRoot);
    }
  }

  // HOLD SPACE TO FIRE
  k.onKeyDown("space", () => {
    if (state.gameOver || state.paused || fireCooldown > 0) return;

    shoot();
    fireCooldown = player.fireRate;
  });

  // POWER-UP TIMER AND HUD
  k.onUpdate(() => {
    if (state.gameOver || state.paused) return;

    const dt = k.dt();

    state.tickPowerup(dt);

    fireCooldown = Math.max(0, fireCooldown - dt);

    const percentage =
      state.maxPowerupTime > 0 ? state.powerupTime / state.maxPowerupTime : 0;

    hud.powerupBar.width = 160 * percentage;

    hud.powerupText.text =
      state.powerupTime > 0 ? `${state.powerupTime.toFixed(1)}s` : "INACTIVE";

    hud.weaponText.text =
      state.currentWeapon === "standard"
        ? "STANDARD"
        : state.currentWeapon === "double"
          ? "DOUBLE ROCKETS"
          : "TRIPLE SHOT";

    hud.systemText.text = `UPGRADES: ${state.powerupsCollected}/10`;
  });

  // TOUCH CONTROLS
  let isTouching = false;

  k.onTouchStart(() => {
    isTouching = true;
  });

  k.onTouchEnd(() => {
    isTouching = false;
  });

  k.onTouchMove((pos) => {
    if (isTouching && !state.gameOver && !state.paused) {
      player.pos.x = pos.x - 240 - PLAYER_SIZE / 2;
      checkBoundaries();
    }
  });

  // BULLET CLEANUP
  k.onUpdate("bullet", (bullet) => {
    if (bullet.pos.y < 0) {
      bullet.destroy();
    }
  });

  // ENEMY SPAWNING
  function spawnEnemy() {
    if (state.gameOver || state.paused) return;

    createEnemy(k, MAP_WIDTH, ENEMY_SPEED, gameRoot);
  }

  function spawnEnemyLoop() {
    if (state.gameOver) return;

    if (!state.paused) {
      spawnEnemy();
    }

    k.wait(1, spawnEnemyLoop);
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
    player,
    isPaused: () => state.paused,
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

      k.wait(0.5, () => {
        k.go("gameover");
      });
    },

    gameRoot,
    isGameOver: () => state.gameOver,
  });

  // ENEMY MOVEMENT AND DIFFICULTY
  k.onUpdate("enemy", (enemy) => {
    if (state.gameOver || state.paused) return;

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
    if (state.gameOver || state.paused) return;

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

  // PAUSE SYSTEM
  let pauseOverlay = null;

  function pauseGame() {
    if (state.gameOver || state.paused) return;

    console.log("PAUSE ACTIVATED");

    state.paused = true;
    pauseOverlay = createPauseScene(k);
  }

  function resumeGame() {
    if (pauseOverlay) {
      pauseOverlay.destroy();
      pauseOverlay = null;
    }

    state.paused = false;
  }

  function quitGame() {
    state.paused = false;
    k.go("start");
  }

  k.onKeyPress("p", () => {
    if (state.paused) {
      resumeGame();
    } else {
      pauseGame();
    }
  });

  k.onKeyPress("m", () => {
    if (state.paused) {
      quitGame();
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
