import { createArcadeButton } from "../ui/arcadeButton.js";

// Creates the main Arcade Station menu.
// Players can select which game they want to play.
export function createArcadeMenuScene(k) {
  // --------------------------------------------------
  // BACKGROUND
  // --------------------------------------------------

  // Creates the dark background behind the game cards.
  k.add([
    k.rect(480, 854),
    k.pos(0, 0),
    k.color(8, 17, 29),
    k.fixed(),
    k.z(-10),
  ]);

  // --------------------------------------------------
  // ARCADE STATION HEADER
  // --------------------------------------------------

  // Main title displayed at the top of the launcher.
  k.add([
    k.text("ARCADE STATION", { size: 36 }),
    k.pos(240, 75),
    k.anchor("center"),
    k.color(45, 220, 235),
    k.fixed(),
  ]);

  // Subtitle explaining what the player should do.
  k.add([
    k.text("SELECT YOUR GAME", { size: 18 }),
    k.pos(240, 125),
    k.anchor("center"),
    k.color(255, 255, 255),
    k.fixed(),
  ]);

  // --------------------------------------------------
  // GAME 1: GALACTIC ASSAULT
  // --------------------------------------------------

  // Creates the visual card for Galactic Assault.
  k.add([
    k.rect(400, 175),
    k.pos(40, 170),
    k.color(12, 25, 36),
    k.outline(3, k.rgb(45, 220, 235)),
    k.fixed(),
  ]);

  // Game title.
  k.add([
    k.text("GALACTIC ASSAULT", { size: 25 }),
    k.pos(240, 215),
    k.anchor("center"),
    k.color(45, 220, 235),
    k.fixed(),
  ]);

  // Short game description.
  k.add([
    k.text("SURVIVE. UPGRADE. DOMINATE.", { size: 14 }),
    k.pos(240, 260),
    k.anchor("center"),
    k.color(220, 220, 220),
    k.fixed(),
  ]);

  // Shows that the game is ready to play.
  k.add([
    k.text("STATUS: AVAILABLE", { size: 14 }),
    k.pos(240, 300),
    k.anchor("center"),
    k.color(45, 230, 140),
    k.fixed(),
  ]);

  // Launches the existing Galactic Assault start scene.
  createArcadeButton(
    k,
    "PLAY GALACTIC ASSAULT",
    70,
    365,
    340,
    () => k.go("start"),
    "green",
  );

  // --------------------------------------------------
  // GAME 2: THE HOLLOW
  // --------------------------------------------------

  // Creates the visual card for the horror platformer.
  k.add([
    k.rect(400, 175),
    k.pos(40, 455),
    k.color(22, 15, 25),
    k.outline(3, k.rgb(180, 55, 75)),
    k.fixed(),
  ]);

  // Game title.
  k.add([
    k.text("THE HOLLOW", { size: 28 }),
    k.pos(240, 500),
    k.anchor("center"),
    k.color(205, 75, 90),
    k.fixed(),
  ]);

  // Short description of the game.
  k.add([
    k.text("A DARK HORROR PLATFORMER", { size: 14 }),
    k.pos(240, 545),
    k.anchor("center"),
    k.color(210, 195, 200),
    k.fixed(),
  ]);

  // Indicates that the game is currently a prototype.
  k.add([
    k.text("STATUS: PLAYABLE PROTOTYPE", { size: 13 }),
    k.pos(240, 585),
    k.anchor("center"),
    k.color(45, 230, 140),
    k.fixed(),
  ]);

  // Launches the first level of The Hollow.
  createArcadeButton(
    k,
    "PLAY THE HOLLOW",
    70,
    650,
    340,
    () => k.go("sideScrollerLevel1"),
    "red",
  );

  // --------------------------------------------------
  // FUTURE GAME SLOT
  // --------------------------------------------------

  // Placeholder for another game we may add later.
  k.add([
    k.rect(400, 65),
    k.pos(40, 755),
    k.color(12, 20, 29),
    k.outline(2, k.rgb(90, 100, 115)),
    k.fixed(),
  ]);

  // Displays the future game availability message.
  k.add([
    k.text("MORE GAMES COMING SOON", { size: 15 }),
    k.pos(240, 788),
    k.anchor("center"),
    k.color(170, 180, 190),
    k.fixed(),
  ]);
}
