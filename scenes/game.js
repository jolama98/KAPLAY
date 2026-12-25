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
import { createArcadeButton } from "../ui/arcadeButton.js";

export function createGameScene(k, state) {
  const MAP_WIDTH = 480;
  const MAP_HEIGHT = 854;
  const ENEMY_SPEED = 100;
  const BG_SPEED = 40;

  // The game world now fills the portrait canvas; no empty side panels.
  const gameRoot = k.add([k.pos(0, 0)]);
  const player = createPlayer(k, MAP_WIDTH, MAP_HEIGHT, gameRoot, state.selectedShip || "ship2");
  state.playerHealth = player.maxHealth;

  const hud = createHUD(k, state.playerHealth, state);

  function addScore(points) {
    state.addScore(points);
    hud.scoreText.text = String(state.score);
  }

  function checkBoundaries() {
    player.pos.x = Math.max(0, Math.min(MAP_WIDTH - PLAYER_SIZE, player.pos.x));
  }

  k.onKeyDown("a", () => {
    if (!state.gameOver && !state.paused) {
      player.move(-player.movementSpeed, 0);
      checkBoundaries();
    }
  });
  k.onKeyDown("d", () => {
    if (!state.gameOver && !state.paused) {
      player.move(player.movementSpeed, 0);
      checkBoundaries();
    }
  });
  k.onKeyDown("left", () => {
    if (!state.gameOver && !state.paused) {
      player.move(-player.movementSpeed, 0);
      checkBoundaries();
    }
  });
  k.onKeyDown("right", () => {
    if (!state.gameOver && !state.paused) {
      player.move(player.movementSpeed, 0);
      checkBoundaries();
    }
  });

  let fireCooldown = 0;
  function shoot() {
    if (state.gameOver || state.paused) return;
    if (state.currentWeapon === "standard") {
      createBullet(k, player, PLAYER_SIZE, "bullet", gameRoot);
    } else if (state.currentWeapon === "double") {
      createBuddleBullet(k, player, PLAYER_SIZE, "doubleBullet", gameRoot);
    } else {
      createTripleBullet(k, player, PLAYER_SIZE, "tripleBullet", gameRoot);
    }
  }

  // Touch/drag anywhere in the playfield to steer; hold to fire.
  let isTouching = false;
  k.onTouchStart((pos) => {
    if (pos.y > 82) isTouching = true;
  });
  k.onTouchEnd(() => { isTouching = false; });
  k.onTouchMove((pos) => {
    if (isTouching && !state.gameOver && !state.paused) {
      player.pos.x = pos.x - PLAYER_SIZE / 2;
      checkBoundaries();
    }
  });

  k.onKeyDown("space", () => {
    if (!state.gameOver && !state.paused && fireCooldown <= 0) {
      shoot();
      fireCooldown = player.fireRate;
    }
  });

  k.onUpdate(() => {
    if (state.gameOver || state.paused) return;
    const dt = k.dt();
    state.tickPowerup(dt);
    fireCooldown = Math.max(0, fireCooldown - dt);

    if (isTouching && fireCooldown <= 0) {
      shoot();
      fireCooldown = player.fireRate;
    }

    const pct = state.maxPowerupTime > 0 ? state.powerupTime / state.maxPowerupTime : 0;
    hud.powerupBar.width = 76 * pct;
    hud.powerupText.text = state.powerupTime > 0 ? `${state.powerupTime.toFixed(1)}s` : "OFF";
    hud.weaponText.text =
      state.currentWeapon === "standard" ? "STANDARD" :
      state.currentWeapon === "double" ? "DOUBLE" : "TRIPLE";
  });

  k.onUpdate("bullet", (bullet) => {
    if (bullet.pos.y < 0) bullet.destroy();
  });

  function spawnEnemy() {
    if (!state.gameOver && !state.paused) createEnemy(k, MAP_WIDTH, ENEMY_SPEED, gameRoot);
  }
  function spawnEnemyLoop() {
    if (state.gameOver) return;
    if (!state.paused) spawnEnemy();
    k.wait(1, spawnEnemyLoop);
  }
  spawnEnemyLoop();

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
    player,
    isPaused: () => state.paused,
    createExplosion: (kaplay, position) => createExplosion(kaplay, position, gameRoot),
    dropItem: (kaplay, position, score) => dropItem(kaplay, position, score, gameRoot),
    ENEMY_SIZE,
    playerHealth: state.playerHealth,
    addScore,
    getScore: () => state.score,
    setPlayerHealth: (value) => state.setHealth(value),
    playerHealthText: hud.playerHealthText,
    healthBar: hud.healthBar,
    flashPlayer,
    activatePowerup: (seconds) => state.activatePowerup(seconds),
    setGameOver: () => {
      state.setGameOver();
      k.wait(0.5, () => k.go("gameover"));
    },
    gameRoot,
    isGameOver: () => state.gameOver,
  });

  const bgScale = MAP_HEIGHT / 480;
  const bgWidth = 640 * bgScale;
  const bgX = (MAP_WIDTH - bgWidth) / 2;
  const background1 = gameRoot.add([
    k.sprite("spaceBackground"), k.pos(bgX, 76), k.scale(bgScale), k.z(-10),
  ]);
  const background2 = gameRoot.add([
    k.sprite("spaceBackground"), k.pos(bgX, 76 - MAP_HEIGHT), k.scale(bgScale), k.z(-10),
  ]);

  k.onUpdate(() => {
    if (state.gameOver || state.paused) return;
    const scroll = BG_SPEED * k.dt();
    background1.pos.y += scroll;
    background2.pos.y += scroll;
    if (background1.pos.y >= MAP_HEIGHT + 76) background1.pos.y = background2.pos.y - MAP_HEIGHT;
    if (background2.pos.y >= MAP_HEIGHT + 76) background2.pos.y = background1.pos.y - MAP_HEIGHT;
  });

  k.onUpdate("enemy", (enemy) => {
    if (state.gameOver || state.paused) return;
    enemy.pos.y += enemy.speed * (state.score >= 5000 ? 1.5 : 1) * k.dt();
    if (enemy.pos.y > MAP_HEIGHT) {
      enemy.pos.y = -ENEMY_SIZE;
      enemy.pos.x = Math.random() * (MAP_WIDTH - ENEMY_SIZE);
    }
  });

  let pauseOverlay = null;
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
  function pauseGame() {
    if (state.gameOver || state.paused) return;
    state.paused = true;
    pauseOverlay = createPauseScene(k, resumeGame, quitGame);
  }

  const pauseButton = createArcadeButton(k, "II", 414, 86, 52, pauseGame, "amber");
  k.onKeyPress("p", pauseGame);
  k.onKeyPress("m", () => { if (state.paused) quitGame(); });

  return { player, gameRoot, hud, spawnEnemy, shoot };
}
