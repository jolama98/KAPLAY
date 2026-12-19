export function createGameOverScene(k, state) {
  k.add([
    k.text("MISSION FAILED", { size: 38 }),
    k.pos(100, 230),
    k.color(255, 65, 65),
    k.fixed(),
  ]);

  k.add([
    k.text(`FINAL SCORE: ${state.score}`, { size: 26 }),
    k.pos(120, 330),
    k.color(255, 255, 255),
    k.fixed(),
  ]);

  k.add([
    k.text("Press ENTER to try again", { size: 20 }),
    k.pos(110, 440),
    k.color(50, 220, 235),
    k.fixed(),
  ]);

  k.add([
    k.text("Press ESC for Main Menu", { size: 18 }),
    k.pos(120, 500),
    k.color(255, 180, 55),
    k.fixed(),
  ]);

  k.onKeyPress("enter", () => {
    state.reset();
    k.go("game");
  });

  k.onKeyPress("escape", () => {
    state.reset();
    k.go("start");
  });
}
