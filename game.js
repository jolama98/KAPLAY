import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

import { createGameScene } from "./scenes/game.js";
import { createGameState } from "./systems/gameState.js";

// KAPLAY INITIALIZATION
const k = kaplay({
  width: 480,
  height: 854,
  stretch: true,
  letterbox: true,
  background: [20, 20, 30],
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

// REGISTER GAME SCENE
k.scene("game", () => {
  createGameScene(k, state);
});

// START GAME
k.go("game");
