export function createShipSelectScene(k, state) {
  const ships = ["ship2", "ship3", "ship4"];

  let selectedIndex = 1;

  // START WITH PREVIOUSLY SELECTED SHIP
  if (state.selectedShip) {
    const savedIndex = ships.indexOf(state.selectedShip);
    if (savedIndex !== -1) selectedIndex = savedIndex;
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

    shipPreview = k.add([
      k.sprite(ships[selectedIndex]),
      k.pos(480, 340),
      k.anchor("center"),
      k.scale(2.5),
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

  // SHIP COUNTER
  const shipCounter = k.add([
    k.text("", { size: 18 }),
    k.pos(430, 510),
    k.color(255, 255, 255),
    k.fixed(),
  ]);

  function refreshSelection() {
    shipName.text = `SHIP ${selectedIndex + 1}`;
    shipCounter.text = `${selectedIndex + 1} / ${ships.length}`;
    updatePreview();
  }

  refreshSelection();

  // INSTRUCTIONS
  k.add([
    k.text("< LEFT / RIGHT >", { size: 20 }),
    k.pos(390, 590),
    k.color(50, 220, 235),
    k.fixed(),
  ]);

  k.add([
    k.text("ENTER - CONFIRM SHIP", { size: 20 }),
    k.pos(365, 650),
    k.color(50, 230, 140),
    k.fixed(),
  ]);

  k.add([
    k.text("ESC - BACK TO MENU", { size: 16 }),
    k.pos(390, 700),
    k.color(180, 180, 180),
    k.fixed(),
  ]);

  // SELECT PREVIOUS SHIP
  k.onKeyPress("left", () => {
    selectedIndex = (selectedIndex - 1 + ships.length) % ships.length;

    refreshSelection();
  });

  // SELECT NEXT SHIP
  k.onKeyPress("right", () => {
    selectedIndex = (selectedIndex + 1) % ships.length;

    refreshSelection();
  });

  // CONFIRM SHIP
  k.onKeyPress("enter", () => {
    state.selectedShip = ships[selectedIndex];
    state.reset();
    k.go("game");
  });

  // RETURN TO START
  k.onKeyPress("escape", () => {
    k.go("start");
  });

  return { shipPreview };
}
