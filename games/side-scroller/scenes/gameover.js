export function createSideScrollerGameOver(k, data = {}) {
  k.add([
    k.text(data.message || "YOU WERE LOST", {
      size: 32,
    }),
    k.pos(240, 300),
    k.anchor("center"),
    k.color(220, 65, 75),
    k.fixed(),
  ]);

  k.add([
    k.text("THE HOLLOW", { size: 22 }),
    k.pos(240, 370),
    k.anchor("center"),
    k.color(160, 170, 180),
    k.fixed(),
  ]);

  k.add([
    k.text("PRESS ENTER TO RETRY", { size: 17 }),
    k.pos(240, 480),
    k.anchor("center"),
    k.color(45, 220, 235),
    k.fixed(),
  ]);

  k.onKeyPress("enter", () => {
    k.go("sideScrollerLevel1");
  });

  k.add([
    k.text("ESC - ARCADE MENU", { size: 14 }),
    k.pos(240, 530),
    k.anchor("center"),
    k.color(150, 160, 175),
    k.fixed(),
  ]);

  k.onKeyPress("escape", () => {
    k.go("arcade");
  });
}
