import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

import { createGameScene } from "./scenes/game.js";
import { createShipSelectScene } from "./scenes/shipSelect.js";
import { createGameOverScene } from "./scenes/gameover.js";
import { createGameState } from "./systems/gameState.js";

// INITIALIZE KAPLAY
console.log("Starting KAPLAY...");

const k = kaplay({
  width: 960,
  height: 854,
  stretch: true,
  letterbox: true,
  background: [12, 15, 24],
});

console.log("KAPLAY INITIALIZED");

// GAME STATE
const state = createGameState();

// LOAD SOUNDS
k.loadSound("shoot", "sound/shoot_laser_02.wav");
k.loadSound("explosionSound", "sound/explosion_small_02.wav");
k.loadSound("bigExplosionSound", "sound/death.wav");
k.loadSound("playerHit", "sound/dark-shoot.wav");

// LOAD ITEMS AND WEAPONS
k.loadSprite("powerupDrop", "assets/items/power-up-1.png");
k.loadSprite("doubleBullet", "assets/items/rocket-1.png");
k.loadSprite("tripleBullet", "assets/shots/3.png");
k.loadSprite("bullet", "assets/shots/1.png");

// LOAD BACKGROUND AND PLAYER
k.loadSprite("spaceBackground", "assets/backgrounds/1.png");
k.loadSprite("player", "assets/ships/2.png");

// LOAD SELECTABLE SHIPS
for (let i = 2; i <= 4; i++) {
  k.loadSprite(`ship${i}`, `assets/ships/${i}.png`);
}

// LOAD RANDOM ENEMIES
k.loadSprite("enemy5", "assets/ships/5.png");
k.loadSprite("enemy9", "assets/ships/9.png");
k.loadSprite("enemy10", "assets/ships/10.png");

// LOAD BOSS ENEMIES
k.loadSprite("boss7", "assets/ships/7.png");
k.loadSprite("boss8", "assets/ships/8.png");

// LOAD SHIELD EFFECTS
k.loadSprite("healthPowerup", "assets/items/power-up-4.png");
k.loadSprite("shieldPowerup", "assets/items/power-up-5.png");
k.loadSprite("shield1", "assets/effects/shield-1.png");

// LOAD EXPLOSION ANIMATION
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

// START SCREEN
k.scene("start", () => {
  k.add([
    k.text("GALACTIC ASSAULT", { size: 48 }),
    k.pos(235, 230),
    k.color(50, 220, 235),
    k.fixed(),
  ]);

  k.add([
    k.text("PRESS ENTER TO BEGIN", { size: 24 }),
    k.pos(325, 430),
    k.color(255, 180, 55),
    k.fixed(),
  ]);

  k.onKeyPress("enter", () => {
    k.go("shipSelect");
  });
});

// SHIP SELECTION
k.scene("shipSelect", () => {
  createShipSelectScene(k, state);
});

// GAME SCENE
k.scene("game", () => {
  createGameScene(k, state);
});

// GAME OVER
k.scene("gameover", () => {
  createGameOverScene(k, state);
});

// START APPLICATION
console.log("Starting start scene...");
k.go("start");
