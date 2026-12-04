// main.js
import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

// Start with options
kaplay({
  width: 640,
  height: 480,
  background: [0, 0, 0],
});
const GRID_SIZE = 280;
const MAP_WIDTH = 640;
const MAP_HEIGHT = 480;
const PLAYER_SIZE = 32;
const player = add([
  rect(PLAYER_SIZE, PLAYER_SIZE),
  area(),
  pos(300, 430),
  color(100, 105, 205),
]);

onKeyDown((key) => {
  if (key === "a") {
    player.move(-GRID_SIZE, 0);
  } else if (key === "d") {
    player.move(GRID_SIZE, 0);
  }
});

onKeyPress("space", () => {
  console.log("Space key pressed!");
});

//TODO - Add a function to check if the player is within the bounds of the map
