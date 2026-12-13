export function createExplosion(k, position) {
  const explosion = k.add([
    k.sprite("explosionSprite"),
    k.pos(position),
    k.anchor("center"),
    k.scale(1.5),
    k.z(10),
  ]);

  explosion.play("bust", {
    onEnd: () => {
      k.destroy(explosion);
    },
  });

  return explosion;
}
