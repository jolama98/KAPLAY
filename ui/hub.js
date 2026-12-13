// PLAEYER HEALTH
const playerHealthText = k.add([
  k.text(`Health: ${playerHealth}`, { size: 20 }),
  k.pos(20, 10),
  k.fixed(),
  k.color(0, 255, 0),
  k.z(100),
]);

const healthBarBackground = k.add([
  k.rect(160, 14),
  k.pos(20, 50),
  k.color(70, 70, 70),
  k.fixed(),
  k.z(100),
]);

const healthBar = k.add([
  k.rect(160, 14),
  k.pos(20, 50),
  k.color(50, 220, 100),
  k.fixed(),
  k.z(101),
]);
