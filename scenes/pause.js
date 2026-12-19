export function createPauseScene(k, onResume, onQuit) {
  const overlay = k.add([
    k.rect(480, 854),
    k.pos(0, 0),
    k.color(10, 15, 25),
    k.opacity(0.9),
    k.fixed(),
    k.z(200),
  ]);

  const title = k.add([
    k.text("GAME PAUSED", { size: 36 }),
    k.pos(115, 280),
    k.color(50, 220, 235),
    k.fixed(),
    k.z(201),
  ]);

  k.add([
    k.text("Press P to Resume", { size: 22 }),
    k.pos(130, 390),
    k.color(255, 255, 255),
    k.fixed(),
    k.z(201),
  ]);

  k.add([
    k.text("Press M to Main Menu", { size: 18 }),
    k.pos(130, 450),
    k.color(255, 180, 55),
    k.fixed(),
    k.z(201),
  ]);

  k.onKeyPress("p", () => {
    k.destroy(overlay);
    k.destroy(title);
    onResume();
  });

  k.onKeyPress("m", () => {
    onQuit();
  });

  return overlay;
}
