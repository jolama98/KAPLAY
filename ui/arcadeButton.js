export function createArcadeButton(
  k,
  label,
  x,
  y,
  width,
  callback,
  accent = "cyan",
) {
  const colors = {
    cyan: k.rgb(45, 220, 235),
    amber: k.rgb(255, 180, 55),
    green: k.rgb(45, 230, 140),
    red: k.rgb(255, 75, 90),
  };

  const accentColor = colors[accent] || colors.cyan;

  const button = k.add([
    k.rect(width, 58),
    k.pos(x, y),
    k.area(),
    k.color(12, 25, 36),
    k.outline(3, accentColor),
    k.fixed(),
    k.z(100),
  ]);

  // TOP ACCENT LINE
  const accentLine = k.add([
    k.rect(width - 12, 4),
    k.pos(x + 6, y + 5),
    k.color(accentColor),
    k.fixed(),
    k.z(101),
  ]);

  // BUTTON LABEL
  const text = k.add([
    k.text(label, { size: 19 }),
    k.pos(x + width / 2, y + 34),
    k.anchor("center"),
    k.color(accentColor),
    k.fixed(),
    k.z(102),
  ]);

  button.onClick(() => {
    callback();
  });

  return {
    destroy() {
      button.destroy();
      accentLine.destroy();
      text.destroy();
    },
  };
}
