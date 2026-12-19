export function createHUD(k, playerHealth) {
  // LEFT COCKPIT PANEL
  k.add([
    k.rect(204, 270),
    k.pos(18, 18),
    k.color(25, 37, 45),
    k.fixed(),
    k.z(100),
  ]);

  const leftTitle = k.add([
    k.text("SHIP SYSTEMS", { size: 16 }),
    k.pos(32, 32),
    k.color(80, 230, 190),
    k.fixed(),
    k.z(102),
  ]);

  // HEALTH
  const playerHealthText = k.add([
    k.text(`HULL: ${playerHealth}%`, { size: 19 }),
    k.pos(32, 75),
    k.color(80, 230, 140),
    k.fixed(),
    k.z(102),
  ]);

  k.add([
    k.rect(160, 14),
    k.pos(32, 108),
    k.color(65, 75, 80),
    k.fixed(),
    k.z(101),
  ]);

  const healthBar = k.add([
    k.rect(160, 14),
    k.pos(32, 108),
    k.color(50, 220, 100),
    k.fixed(),
    k.z(102),
  ]);

  // SCORE
  k.add([
    k.text("MISSION SCORE", { size: 13 }),
    k.pos(32, 151),
    k.color(150, 180, 190),
    k.fixed(),
    k.z(102),
  ]);

  const scoreText = k.add([
    k.text("0", { size: 25 }),
    k.pos(32, 175),
    k.color(255, 255, 255),
    k.fixed(),
    k.z(102),
  ]);

  // LEFT BLINKING LIGHTS
  const lights = [];

  for (let i = 0; i < 3; i++) {
    const light = k.add([
      k.circle(5),
      k.pos(35 + i * 25, 245),
      k.color(50, 230, 160),
      k.fixed(),
      k.z(103),
    ]);

    lights.push(light);
  }

  // RIGHT COCKPIT PANEL
  k.add([
    k.rect(204, 330),
    k.pos(738, 18),
    k.color(25, 37, 45),
    k.fixed(),
    k.z(100),
  ]);

  k.add([
    k.text("WEAPON SYSTEMS", { size: 16 }),
    k.pos(752, 32),
    k.color(255, 195, 70),
    k.fixed(),
    k.z(102),
  ]);

  // WEAPON MODE
  const weaponText = k.add([
    k.text("STANDARD", { size: 22 }),
    k.pos(752, 85),
    k.color(100, 220, 255),
    k.fixed(),
    k.z(102),
  ]);

  k.add([
    k.text("POWER-UP TIMER", { size: 13 }),
    k.pos(752, 145),
    k.color(255, 200, 70),
    k.fixed(),
    k.z(102),
  ]);

  const powerupText = k.add([
    k.text("INACTIVE", { size: 20 }),
    k.pos(752, 170),
    k.color(255, 200, 70),
    k.fixed(),
    k.z(102),
  ]);

  k.add([
    k.rect(160, 14),
    k.pos(752, 205),
    k.color(65, 75, 80),
    k.fixed(),
    k.z(101),
  ]);

  const powerupBar = k.add([
    k.rect(0, 14),
    k.pos(752, 205),
    k.color(255, 195, 45),
    k.fixed(),
    k.z(102),
  ]);

  // SYSTEM STATUS
  k.add([
    k.text("SYSTEM STATUS", { size: 13 }),
    k.pos(752, 250),
    k.color(150, 180, 190),
    k.fixed(),
    k.z(102),
  ]);

  const systemText = k.add([
    k.text("ONLINE", { size: 18 }),
    k.pos(752, 275),
    k.color(60, 230, 140),
    k.fixed(),
    k.z(102),
  ]);

  // RIGHT BLINKING LIGHT
  const warningLight = k.add([
    k.circle(6),
    k.pos(758, 320),
    k.color(60, 230, 140),
    k.fixed(),
    k.z(103),
  ]);

  // BLINKING LIGHT ANIMATION
  let blinkTimer = 0;
  let lightsOn = true;

  k.onUpdate(() => {
    blinkTimer += k.dt();

    if (blinkTimer >= 0.5) {
      blinkTimer = 0;
      lightsOn = !lightsOn;

      const lightColor = lightsOn ? k.rgb(50, 230, 160) : k.rgb(35, 75, 75);

      for (const light of lights) {
        light.color = lightColor;
      }

      warningLight.color = lightsOn ? k.rgb(255, 190, 50) : k.rgb(75, 55, 30);
    }
  });

  return {
    playerHealthText,
    healthBar,
    scoreText,
    powerupText,
    powerupBar,
    weaponText,
    systemText,
  };
}
