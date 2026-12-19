export function createPauseScene(k, onResume, onQuit) {
  const elements = [];

  elements.push(
    k.add([
      k.rect(960, 854),
      k.pos(0, 0),
      k.color(10, 15, 25),
      k.opacity(0.92),
      k.fixed(),
      k.z(200),
    ]),
  );

  elements.push(
    k.add([
      k.text("GAME PAUSED", { size: 42 }),
      k.pos(340, 280),
      k.color(50, 220, 235),
      k.fixed(),
      k.z(201),
    ]),
  );

  elements.push(
    k.add([
      k.text("Press P to Resume", { size: 24 }),
      k.pos(365, 390),
      k.color(255, 255, 255),
      k.fixed(),
      k.z(201),
    ]),
  );

  elements.push(
    k.add([
      k.text("Press M to Main Menu", { size: 20 }),
      k.pos(365, 450),
      k.color(255, 180, 55),
      k.fixed(),
      k.z(201),
    ]),
  );

  return {
    destroy() {
      elements.forEach((element) => element.destroy());
    },
    resume: onResume,
    quit: onQuit,
  };
}
