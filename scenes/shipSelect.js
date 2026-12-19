export function createShipSelectScene(k, state) {
  const ships = ["ship2", "ship3", "ship4"];

  const shipUnlockScores = {
    ship2: 0,
    ship3: 2000,
    ship4: 5000,
  };

  const shipNames = {
    ship2: "INTERCEPTOR",
    ship3: "VANGUARD",
    ship4: "DESTROYER",
  };

  let selectedIndex = 0;

  if (state.selectedShip) {
    const savedIndex = ships.indexOf(state.selectedShip);

    if (savedIndex !== -1 && state.unlockedShips.includes(state.selectedShip)) {
      selectedIndex = savedIndex;
    }
  }

  // BACKGROUND
  k.add([
    k.sprite("spaceBackground"),
    k.pos(0, 0),
    k.scale(2),
    k.opacity(0.35),
    k.fixed(),
    k.z(-10),
  ]);

  // TITLE
  k.add([
    k.text("SELECT YOUR SHIP", { size: 38 }),
    k.pos(310, 100),
    k.color(50, 220, 235),
    k.fixed(),
  ]);

  // SHIP PREVIEW
  let shipPreview;

  function updatePreview() {
    if (shipPreview) {
      k.destroy(shipPreview);
    }

    const ship = ships[selectedIndex];
    const unlocked = state.unlockedShips.includes(ship);

    shipPreview = k.add([
      k.sprite(ship),
      k.pos(480, 340),
      k.anchor("center"),
      k.scale(2.5),
      k.opacity(unlocked ? 1 : 0.35),
      k.fixed(),
    ]);
  }

  updatePreview();

  // SHIP NAME
  const shipName = k.add([
    k.text("", { size: 25 }),
    k.pos(390, 465),
    k.color(255, 180, 55),
    k.fixed(),
  ]);

  // SHIP STATUS
  const shipStatus = k.add([
    k.text("", { size: 20 }),
    k.pos(350, 510),
    k.color(255, 255, 255),
    k.fixed(),
  ]);

  // SHIP COUNTER
  const shipCounter = k.add([
    k.text("", { size: 18 }),
    k.pos(430, 550),
    k.color(255, 255, 255),
    k.fixed(),
  ]);

  function refreshSelection() {
    const ship = ships[selectedIndex];
    const unlocked = state.unlockedShips.includes(ship);
    const requiredScore = shipUnlockScores[ship];

    shipName.text = shipNames[ship];

    if (unlocked) {
      shipStatus.text = "UNLOCKED";
      shipStatus.color = k.rgb(50, 230, 140);
    } else {
      shipStatus.text = `LOCKED - ${requiredScore} POINTS REQUIRED`;
      shipStatus.color = k.rgb(255, 80, 80);
    }

    shipCounter.text = `${selectedIndex + 1} / ${ships.length}`;

    updatePreview();
  }

  refreshSelection();

  // INSTRUCTIONS
  k.add([
    k.text("< LEFT / RIGHT >", { size: 20 }),
    k.pos(390, 620),
    k.color(50, 220, 235),
    k.fixed(),
  ]);

  k.add([
    k.text("ENTER - CONFIRM SHIP", { size: 20 }),
    k.pos(365, 665),
    k.color(50, 230, 140),
    k.fixed(),
  ]);

  k.add([
    k.text("ESC - BACK TO MENU", { size: 16 }),
    k.pos(390, 710),
    k.color(180, 180, 180),
    k.fixed(),
  ]);

  // PREVIOUS SHIP
  k.onKeyPress("left", () => {
    selectedIndex = (selectedIndex - 1 + ships.length) % ships.length;

    refreshSelection();
  });

  // NEXT SHIP
  k.onKeyPress("right", () => {
    selectedIndex = (selectedIndex + 1) % ships.length;

    refreshSelection();
  });

  // CONFIRM SHIP
  k.onKeyPress("enter", () => {
    const selectedShip = ships[selectedIndex];

    if (!state.unlockedShips.includes(selectedShip)) {
      console.log("This ship is locked!");
      return;
    }

    state.selectedShip = selectedShip;
    state.reset();

    k.go("game");
  });

  // RETURN TO START
  k.onKeyPress("escape", () => {
    k.go("start");
  });

  return { shipPreview };
}
