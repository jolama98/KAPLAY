import { createArcadeButton } from "../ui/arcadeButton.js";

export function createGameOverScene(k, state) {
  k.add([k.sprite("spaceBackground"), k.pos(0, 0), k.scale(1.4), k.opacity(0.25), k.fixed(), k.z(-10)]);
  k.add([k.text("MISSION FAILED", { size: 34 }), k.pos(240, 220), k.anchor("center"), k.color(255, 75, 90), k.fixed()]);
  k.add([k.text(`SCORE  ${state.score}`, { size: 25 }), k.pos(240, 310), k.anchor("center"), k.color(255, 255, 255), k.fixed()]);
  k.add([k.text(`HIGH SCORE  ${state.highScore}`, { size: 21 }), k.pos(240, 360), k.anchor("center"), k.color(50, 220, 235), k.fixed()]);
  createArcadeButton(k, "PLAY AGAIN", 105, 460, 270, () => { state.reset(); k.go("game"); }, "green");
  createArcadeButton(k, "MAIN MENU", 105, 545, 270, () => { state.reset(); k.go("start"); }, "amber");
  k.onKeyPress("enter", () => { state.reset(); k.go("game"); });
  k.onKeyPress("escape", () => { state.reset(); k.go("start"); });
}
