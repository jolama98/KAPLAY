export function createExplosion(k, position, gameRoot) {
  const explosion = gameRoot.add([
    k.sprite("explosionSprite"),
    k.pos(position),
    k.anchor("center"),
    k.scale(1.5),
    k.z(10),
  ]);

  explosion.play("bust", {
    onEnd: () => {
      explosion.destroy();
    },
  });

  return explosion;
}
