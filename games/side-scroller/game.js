import { createLevel1 } from "./scenes/level1.js";
import { createSideScrollerGameOver } from "./scenes/gameover.js";

export function registerSideScroller(k) {
  k.scene("sideScrollerLevel1", () => {
    createLevel1(k);
  });

  k.scene("sideScrollerGameOver", (data) => {
    createSideScrollerGameOver(k, data);
  });
}
