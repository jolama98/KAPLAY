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

// LOAD SPRITES
k.loadSprite("powerupDrop", "assets/items/power-up-1.png");
k.loadSprite("doubleBullet", "assets/items/rocket-1.png");
k.loadSprite("tripleBullet", "assets/shots/3.png");

k.loadSprite("spaceBackground", "assets/backgrounds/1.png");
k.loadSprite("player", "assets/ships/2.png");
k.loadSprite("enemy", "assets/ships/9.png");
k.loadSprite("boss", "assets/ships/8.png");
k.loadSprite("bullet", "assets/shots/1.png");

// EXPLOSION ANIMATION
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

// LOAD SELECTABLE SHIPS
for (let i = 2; i <= 4; i++) {
  k.loadSprite(`ship${i}`, `assets/ships/${i}.png`);
}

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
