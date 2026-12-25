import { createArcadeButton } from "../ui/arcadeButton.js";
import { SHIP_STATS } from "../entities/player.js";

export function createShipSelectScene(k, state) {
  const ships = ["ship2", "ship3", "ship4"];
  const unlockScores = { ship2: 0, ship3: 2000, ship4: 5000 };
  const names = { ship2: "INTERCEPTOR", ship3: "VANGUARD", ship4: "DESTROYER" };
  let selectedIndex = Math.max(0, ships.indexOf(state.selectedShip));

  k.add([k.sprite("spaceBackground"), k.pos(0, 0), k.scale(1.4), k.opacity(0.3), k.fixed(), k.z(-10)]);
  k.add([k.text("SELECT SHIP", { size: 34 }), k.pos(240, 75), k.anchor("center"), k.color(50, 220, 235), k.fixed()]);

  let preview;
  const nameText = k.add([k.text("", { size: 24 }), k.pos(240, 390), k.anchor("center"), k.color(255, 180, 55), k.fixed()]);
  const statusText = k.add([k.text("", { size: 16 }), k.pos(240, 425), k.anchor("center"), k.color(50, 230, 140), k.fixed()]);
  const statsText = k.add([k.text("", { size: 17, lineSpacing: 7, align: "center" }), k.pos(240, 470), k.anchor("center"), k.color(255, 255, 255), k.fixed()]);
  const counterText = k.add([k.text("", { size: 15 }), k.pos(240, 555), k.anchor("center"), k.color(180, 200, 215), k.fixed()]);
  k.add([k.text(`HIGH SCORE  ${state.highScore}`, { size: 15 }), k.pos(240, 600), k.anchor("center"), k.color(50, 220, 235), k.fixed()]);

  function refresh() {
    const ship = ships[selectedIndex];
    const unlocked = state.unlockedShips.includes(ship);
    const stats = SHIP_STATS[ship];
    if (preview) preview.destroy();
    preview = k.add([
      k.sprite(ship), k.pos(240, 245), k.anchor("center"), k.scale(2.5),
      k.opacity(unlocked ? 1 : 0.35), k.fixed(),
    ]);
    nameText.text = names[ship];
    statusText.text = unlocked ? "UNLOCKED" : `LOCKED — ${unlockScores[ship]} POINTS`;
    statusText.color = unlocked ? k.rgb(50, 230, 140) : k.rgb(255, 80, 80);
    statsText.text =
      `HULL  ${stats.health}\n` +
      `SPEED  ${stats.movementSpeed}\n` +
      `FIRE INTERVAL  ${stats.fireRate.toFixed(1)}s`;
    counterText.text = `${selectedIndex + 1} / ${ships.length}`;
  }
  function previous() { selectedIndex = (selectedIndex + ships.length - 1) % ships.length; refresh(); }
  function next() { selectedIndex = (selectedIndex + 1) % ships.length; refresh(); }
  function confirm() {
    const ship = ships[selectedIndex];
    if (!state.unlockedShips.includes(ship)) return;
    state.selectedShip = ship;
    state.reset();
    k.go("game");
  }
  refresh();

  createArcadeButton(k, "PREV", 35, 650, 125, previous, "cyan");
  createArcadeButton(k, "NEXT", 320, 650, 125, next, "cyan");
  createArcadeButton(k, "CONFIRM", 105, 725, 270, confirm, "green");
  createArcadeButton(k, "BACK", 155, 795, 170, () => k.go("start"), "amber");

  k.onKeyPress("left", previous);
  k.onKeyPress("right", next);
  k.onKeyPress("enter", confirm);
  k.onKeyPress("escape", () => k.go("start"));
}
