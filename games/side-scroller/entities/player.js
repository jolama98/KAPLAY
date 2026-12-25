export function createPlayer(k, x, y) {
  const player = k.add([
    k.rect(28, 42),
    k.pos(x, y),
    k.area(),
    k.body(),
    k.color(190, 205, 210),
    k.outline(2, k.rgb(35, 45, 55)),
    k.anchor("center"),
    k.health(3),
    "player",
  ]);

  const speed = 220;
  const jumpForce = 600;

  player.onUpdate(() => {
    let direction = 0;

    if (k.isKeyDown("left") || k.isKeyDown("a")) {
      direction -= 1;
    }

    if (k.isKeyDown("right") || k.isKeyDown("d")) {
      direction += 1;
    }

    player.move(direction * speed, 0);
  });

  function jump() {
    if (player.isGrounded()) {
      player.jump(jumpForce);
    }
  }

  k.onKeyPress("space", jump);
  k.onKeyPress("up", jump);
  k.onKeyPress("w", jump);

  return player;
}
