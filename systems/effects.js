// COLLISIONS_FLASHES

function flashPlayer() {
  let flashes = 0;

  k.loop(0.15, () => {
    if (flashes >= 6) {
      player.color = k.rgb(255, 255, 255);
      return;
    }

    if (flashes % 2 === 0) {
      player.color = k.rgb(255, 0, 0);
    } else {
      player.color = k.rgb(255, 255, 255);
    }

    flashes++;
  });
}

// EXPLOSIONS

function createExplosion(position) {
  const explosion = k.add([
    k.sprite("explosionSprite"),
    k.pos(position),
    k.anchor("center"),
    k.scale(1.5),
  ]);

  explosion.play("bust", {
    onEnd: () => {
      explosion.destroy();
    },
  });
}
