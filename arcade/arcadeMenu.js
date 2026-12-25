import { createArcadeButton } from "../ui/arcadeButton.js";

export function createArcadeMenuScene(k) {
  k.add([
    k.text("ARCADE STATION", { size: 36 }),
    k.pos(240, 100),
    k.anchor("center"),
    k.color(45, 220, 235),
    k.fixed(),
  ]);

  k.add([
    k.text("SELECT YOUR GAME", { size: 18 }),
    k.pos(240, 155),
    k.anchor("center"),
    k.color(255, 255, 255),
    k.fixed(),
  ]);

  // Galactic Assault card
  k.add([
    k.rect(400, 190),
    k.pos(40, 220),
    k.color(12, 25, 36),
    k.outline(3, k.rgb(45, 220, 235)),
    k.fixed(),
  ]);

  k.add([
    k.text("GALACTIC ASSAULT", { size: 25 }),
    k.pos(240, 265),
    k.anchor("center"),
    k.color(45, 220, 235),
    k.fixed(),
  ]);

  k.add([
    k.text("SURVIVE. UPGRADE. DOMINATE.", { size: 15 }),
    k.pos(240, 315),
    k.anchor("center"),
    k.color(220, 220, 220),
    k.fixed(),
  ]);

  k.add([
    k.text("STATUS: AVAILABLE", { size: 14 }),
    k.pos(240, 355),
    k.anchor("center"),
    k.color(45, 230, 140),
    k.fixed(),
  ]);

  createArcadeButton(
    k,
    "PLAY GALACTIC ASSAULT",
    70,
    440,
    340,
    () => k.go("start"),
    "green",
  );

  // Future game slots
  for (let i = 0; i < 2; i++) {
    const y = 535 + i * 105;

    k.add([
      k.rect(400, 85),
      k.pos(40, y),
      k.color(12, 20, 29),
      k.outline(2, k.rgb(90, 100, 115)),
      k.fixed(),
    ]);

    k.add([
      k.text(`GAME SLOT 0${i + 2}`, { size: 19 }),
      k.pos(240, y + 28),
      k.anchor("center"),
      k.color(170, 180, 190),
      k.fixed(),
    ]);

    k.add([
      k.text("COMING SOON", { size: 13 }),
      k.pos(240, y + 58),
      k.anchor("center"),
      k.color(255, 180, 55),
      k.fixed(),
    ]);
  }
}
