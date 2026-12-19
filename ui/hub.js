export function createHUD(k, playerHealth, state) {
  // COLORS
  const metal = [35, 48, 59];
  const darkMetal = [16, 25, 34];
  const edge = [65, 91, 105];
  const cyan = [50, 220, 235];
  const orange = [255, 180, 55];
  const green = [50, 230, 140];

  // HELPER FUNCTIONS
  const addRect = (x, y, w, h, color, z = 100) =>
    k.add([k.rect(w, h), k.pos(x, y), k.color(...color), k.fixed(), k.z(z)]);

  const addText = (text, x, y, size, color, z = 105) =>
    k.add([
      k.text(text, { size }),
      k.pos(x, y),
      k.color(...color),
      k.fixed(),
      k.z(z),
    ]);

  const addLight = (x, y, color, radius = 5) =>
    k.add([
      k.circle(radius),
      k.pos(x, y),
      k.color(...color),
      k.fixed(),
      k.z(108),
    ]);

  // GAMEPLAY VIEWPORT FRAME
  addRect(228, 0, 12, 854, edge, 95);
  addRect(720, 0, 12, 854, edge, 95);

  addRect(228, 0, 504, 8, [90, 125, 140], 96);
  addRect(228, 846, 504, 8, [90, 125, 140], 96);

  addRect(232, 8, 4, 838, cyan, 97);
  addRect(724, 8, 4, 838, cyan, 97);

  // LEFT PANEL HOUSING
  addRect(10, 10, 212, 834, darkMetal, 98);
  addRect(16, 16, 200, 822, metal, 99);
  addRect(22, 22, 188, 810, darkMetal, 100);

  addRect(16, 16, 200, 5, cyan, 101);
  addRect(16, 833, 200, 5, edge, 101);
  addRect(16, 22, 5, 810, edge, 101);

  // FLIGHT CONTROL
  addText("FLIGHT CONTROL", 32, 35, 15, cyan);
  addRect(32, 59, 160, 2, edge, 102);

  // HULL INTEGRITY
  addText("HULL INTEGRITY", 32, 75, 13, green);

  const playerHealthText = addText(
    `HULL: ${playerHealth}%`,
    32,
    100,
    21,
    green,
  );

  addRect(32, 132, 160, 16, [60, 75, 80], 102);

  const healthBar = addRect(32, 132, 160, 16, green, 103);

  // MISSION SCORE
  addText("MISSION SCORE", 32, 165, 13, cyan);

  const scoreText = addText("0", 32, 190, 27, [255, 255, 255]);

  addRect(32, 230, 160, 2, edge, 102);

  // ENGINE OUTPUT
  addText("ENGINE OUTPUT", 32, 247, 12, orange);

  addRect(32, 272, 160, 8, [55, 65, 75], 102);
  const engineBar = addRect(32, 272, 110, 8, orange, 103);

  // NAVIGATION RADAR
  addText("NAVIGATION RADAR", 32, 300, 12, cyan);

  k.add([
    k.circle(42),
    k.pos(70, 350),
    k.color(55, 75, 90),
    k.fixed(),
    k.z(102),
  ]);

  k.add([
    k.circle(34),
    k.pos(78, 358),
    k.color(15, 30, 40),
    k.fixed(),
    k.z(103),
  ]);

  // RADAR CENTER
  const radarLight = addLight(109, 390, cyan, 4);

  addText("SYS 01", 145, 380, 12, cyan);

  addRect(32, 440, 160, 2, edge, 102);

  // VESSEL SCHEMATIC
  addText("VESSEL SCHEMATIC", 32, 458, 12, cyan);

  k.add([
    k.sprite(state.selectedShip || "ship2"),
    k.pos(92, 492),
    k.scale(1.5),
    k.fixed(),
    k.z(104),
  ]);

  // ENGINE INDICATORS
  addText("ENGINE 01", 32, 545, 10, orange);
  addText("ENGINE 02", 125, 545, 10, orange);

  const engineLights = [
    addLight(55, 565, green, 5),
    addLight(148, 565, green, 5),
  ];

  addRect(32, 590, 160, 2, edge, 102);

  // SHIELD GENERATOR
  addText("SHIELD GENERATOR", 32, 607, 12, cyan);

  addRect(32, 632, 160, 10, [55, 65, 75], 102);

  const shieldBar = addRect(32, 632, 160, 10, cyan, 103);

  // REACTOR OUTPUT
  addText("REACTOR OUTPUT", 32, 658, 12, orange);

  addRect(32, 683, 160, 8, [55, 65, 75], 102);

  const reactorBar = addRect(32, 683, 125, 8, orange, 103);

  // AUXILIARY SYSTEMS
  addRect(32, 710, 160, 2, edge, 102);

  addText("AUXILIARY SYSTEMS", 32, 727, 12, cyan);

  const leftLights = [
    addLight(38, 765, green),
    addLight(65, 765, orange),
    addLight(92, 765, cyan),
  ];

  addText("SYSTEMS ONLINE", 32, 785, 11, green);

  // RIGHT PANEL HOUSING
  addRect(738, 10, 212, 834, darkMetal, 98);
  addRect(744, 16, 200, 822, metal, 99);
  addRect(750, 22, 188, 810, darkMetal, 100);

  addRect(744, 16, 200, 5, orange, 101);
  addRect(744, 833, 200, 5, edge, 101);
  addRect(939, 22, 5, 810, edge, 101);

  // WEAPON CONTROL
  addText("WEAPON CONTROL", 760, 35, 15, orange);
  addRect(760, 59, 160, 2, edge, 102);

  addText("ACTIVE WEAPON", 760, 80, 13, cyan);

  const weaponText = addText("STANDARD", 760, 110, 21, cyan);

  // POWER-UP TIMER
  addText("POWER-UP CHARGE", 760, 165, 13, orange);

  const powerupText = addText("INACTIVE", 760, 190, 20, orange);

  addRect(760, 228, 160, 16, [60, 75, 80], 102);

  const powerupBar = addRect(760, 228, 0, 16, orange, 103);

  // FIRE CONTROL
  addRect(760, 270, 160, 2, edge, 102);

  addText("FIRE CONTROL", 760, 292, 13, cyan);

  const fireLight = addLight(772, 340, green, 7);

  const systemText = addText("READY", 795, 332, 17, green);

  // TACTICAL RADAR
  addText("TACTICAL RADAR", 760, 385, 12, cyan);

  k.add([
    k.circle(52),
    k.pos(796, 420),
    k.color(55, 75, 90),
    k.fixed(),
    k.z(102),
  ]);

  k.add([
    k.circle(43),
    k.pos(805, 429),
    k.color(10, 35, 42),
    k.fixed(),
    k.z(103),
  ]);

  const radarStatusLight = addLight(891, 488, green, 4);

  addText("RADAR ONLINE", 760, 510, 12, cyan);

  // RADAR DISPLAY LINES
  for (let i = 0; i < 4; i++) {
    addRect(760, 545 + i * 13, 160, 4, edge, 102);
  }

  // WARNING SYSTEM
  addText("WARNING SYSTEM", 760, 615, 12, orange);

  const warningLight = addLight(770, 655, orange, 6);

  const warningText = addText("ALL CLEAR", 790, 647, 14, green);

  // TACTICAL DISPLAY
  addRect(760, 685, 160, 2, edge, 102);

  addText("TACTICAL SYSTEMS", 760, 705, 12, cyan);

  addText("ENEMY DETECTION", 760, 735, 10, orange);

  const enemyStatus = addText("SCANNING...", 760, 755, 12, green);

  // RIGHT PANEL LIGHTS
  const rightLights = [
    addLight(770, 800, green),
    addLight(795, 800, cyan),
    addLight(820, 800, orange),
  ];

  // PANEL LIGHT ANIMATION
  let blinkTimer = 0;
  let lightsOn = true;

  k.onUpdate(() => {
    blinkTimer += k.dt();

    if (blinkTimer >= 0.5) {
      blinkTimer = 0;
      lightsOn = !lightsOn;

      leftLights.forEach((light, index) => {
        light.color = lightsOn ? [green, orange, cyan][index] : darkMetal;
      });

      rightLights.forEach((light, index) => {
        light.color = lightsOn ? [green, cyan, orange][index] : darkMetal;
      });

      engineLights.forEach((light) => {
        light.color = lightsOn ? green : darkMetal;
      });

      fireLight.color = lightsOn ? green : darkMetal;

      warningLight.color = lightsOn ? orange : darkMetal;

      radarLight.color = lightsOn ? cyan : darkMetal;

      radarStatusLight.color = lightsOn ? green : darkMetal;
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
    warningText,
    enemyStatus,
    shieldBar,
    engineBar,
    reactorBar,
    engineLights,
    leftLights,
    rightLights,
    radarLight,
  };
}
