import { createPlayer } from "../entities/player.js";

export function createLevel1(k) {
  k.setGravity(1600);

  // Background
  k.add([
    k.rect(480, 854),
    k.pos(0, 0),
    k.color(13, 16, 24),
    k.fixed(),
    k.z(-10),
  ]);

  // Atmospheric background details
  k.add([
    k.text("THE HOLLOW", { size: 28 }),
    k.pos(240, 65),
    k.anchor("center"),
    k.color(150, 160, 175),
    k.fixed(),
  ]);

  k.add([
    k.text("LEVEL 01 - ABANDONED FACILITY", { size: 13 }),
    k.pos(240, 105),
    k.anchor("center"),
    k.color(100, 110, 125),
    k.fixed(),
  ]);

  // Ground
  k.add([
    k.rect(480, 50),
    k.pos(0, 804),
    k.area(),
    k.body({ isStatic: true }),
    k.color(45, 48, 55),
  ]);

  // Platforms
  const platforms = [
    { x: 100, y: 690, w: 120 },
    { x: 280, y: 590, w: 110 },
    { x: 80, y: 475, w: 130 },
    { x: 280, y: 360, w: 120 },
  ];

  for (const p of platforms) {
    k.add([
      k.rect(p.w, 20),
      k.pos(p.x, p.y),
      k.area(),
      k.body({ isStatic: true }),
      k.color(65, 72, 82),
      k.outline(2, k.rgb(100, 110, 125)),
    ]);
  }

  // Hazard
  k.add([
    k.rect(65, 18),
    k.pos(235, 786),
    k.area(),
    k.color(180, 45, 55),
    "hazard",
  ]);

  // Exit
  k.add([
    k.rect(40, 75),
    k.pos(415, 729),
    k.area(),
    k.color(35, 160, 125),
    k.outline(3, k.rgb(90, 255, 190)),
    "exit",
  ]);

  const player = createPlayer(k, 45, 750);

  // Hazard collision
  player.onCollide("hazard", () => {
    k.go("sideScrollerGameOver");
  });

  // Level completion
  player.onCollide("exit", () => {
    k.go("sideScrollerGameOver", {
      message: "LEVEL COMPLETE",
    });
  });

  // Keep player within the screen
  player.onUpdate(() => {
    if (player.pos.x < 14) {
      player.pos.x = 14;
    }

    if (player.pos.x > 466) {
      player.pos.x = 466;
    }

    if (player.pos.y > 900) {
      k.go("sideScrollerGameOver");
    }
  });
}
