export function createHUD(k, playerHealth, state) {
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

  // Compact top HUD: leaves almost all of the portrait screen for gameplay.
  addRect(0, 0, 480, 76, [8, 17, 29], 90);
  addRect(0, 74, 480, 2, [45, 220, 235], 91);

  addText("HULL", 14, 10, 11, [50, 220, 235]);
  const playerHealthText = addText(`${playerHealth}`, 14, 29, 20, [50, 230, 140]);
  addRect(14, 57, 112, 7, [45, 58, 68], 101);
  const healthBar = addRect(14, 57, 112, 7, [50, 230, 140], 102);

  addText("SCORE", 145, 10, 11, [50, 220, 235]);
  const scoreText = addText("0", 145, 29, 20, [255, 255, 255]);

  addText("WEAPON", 275, 10, 11, [255, 180, 55]);
  const weaponText = addText("STANDARD", 275, 29, 15, [255, 180, 55]);

  addText("POWER", 390, 10, 11, [50, 220, 235]);
  const powerupText = addText("OFF", 390, 29, 15, [255, 180, 55]);
  addRect(390, 57, 76, 7, [45, 58, 68], 101);
  const powerupBar = addRect(390, 57, 0, 7, [255, 180, 55], 102);

  return {
    playerHealthText,
    healthBar,
    scoreText,
    powerupText,
    powerupBar,
    weaponText,
    systemText: { text: "READY" },
  };
}
