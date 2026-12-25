import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

import { createArcadeMenuScene } from "./arcade/arcadeMenu.js";
import { createGameScene } from "./scenes/game.js";
import { createShipSelectScene } from "./scenes/shipSelect.js?v=4";
import { createGameOverScene } from "./scenes/gameover.js";
import { createGameState } from "./systems/gameState.js";
import { createArcadeButton } from "./ui/arcadeButton.js";
import { registerSideScroller } from "./games/side-scroller/game.js";

const k = kaplay({
  width: 480,
  height: 854,
  stretch: true,
  letterbox: true,
  background: [8, 17, 29],
});

const state = createGameState();

// Galactic Assault assets
k.loadSound("shoot", "sound/shoot_laser_02.wav");
k.loadSound("explosionSound", "sound/explosion_small_02.wav");
k.loadSound("bigExplosionSound", "sound/death.wav");
k.loadSound("playerHit", "sound/dark-shoot.wav");

k.loadSprite("powerupDrop", "assets/items/power-up-1.png");
k.loadSprite("doubleBullet", "assets/items/rocket-1.png");
k.loadSprite("tripleBullet", "assets/shots/3.png");
k.loadSprite("bullet", "assets/shots/1.png");
k.loadSprite("spaceBackground", "assets/backgrounds/1.png");
k.loadSprite("player", "assets/ships/2.png");

for (let i = 2; i <= 4; i++) {
  k.loadSprite(`ship${i}`, `assets/ships/${i}.png`);
}

k.loadSprite("enemy5", "assets/ships/5.png");
k.loadSprite("enemy9", "assets/ships/9.png");
k.loadSprite("enemy10", "assets/ships/10.png");
k.loadSprite("boss7", "assets/ships/7.png");
k.loadSprite("boss8", "assets/ships/8.png");
k.loadSprite("healthPowerup", "assets/items/power-up-4.png");
k.loadSprite("shieldPowerup", "assets/items/power-up-5.png");
k.loadSprite("shield1", "assets/effects/shield-1.png");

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

// Galactic Assault start menu
k.scene("start", () => {
  k.add([
    k.sprite("spaceBackground"),
    k.pos(0, 0),
    k.scale(1.4),
    k.opacity(0.35),
    k.fixed(),
    k.z(-10),
  ]);

  k.add([
    k.text("GALACTIC", { size: 43 }),
    k.pos(240, 250),
    k.anchor("center"),
    k.color(50, 220, 235),
    k.fixed(),
  ]);

  k.add([
    k.text("ASSAULT", { size: 43 }),
    k.pos(240, 300),
    k.anchor("center"),
    k.color(255, 180, 55),
    k.fixed(),
  ]);

  k.add([
    k.text(`HIGH SCORE  ${state.highScore}`, { size: 18 }),
    k.pos(240, 375),
    k.anchor("center"),
    k.color(255, 255, 255),
    k.fixed(),
  ]);

  createArcadeButton(
    k,
    "START GAME",
    105,
    445,
    270,
    () => k.go("shipSelect"),
    "green",
  );

  createArcadeButton(
    k,
    "ARCADE MENU",
    105,
    525,
    270,
    () => k.go("arcade"),
    "cyan",
  );

  k.onKeyPress("enter", () => k.go("shipSelect"));
});

// Register Galactic Assault scenes
k.scene("shipSelect", () => createShipSelectScene(k, state));
k.scene("game", () => createGameScene(k, state));
k.scene("gameover", () => createGameOverScene(k, state));

// Register Arcade Station
k.scene("arcade", () => createArcadeMenuScene(k));

// Register The Hollow
registerSideScroller(k);

// Start at Arcade Station
k.go("arcade");
