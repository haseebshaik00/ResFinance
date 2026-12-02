import { expect, test } from "@playwright/test";

test("dotted orbit rings flow while staying concentric", async ({ page }) => {
  await page.goto("/");

  const geometry = await page.locator(".ecosystem-svg").evaluate((svg) => {
    const { width, height } = (svg as SVGSVGElement).viewBox.baseVal;
    const rings = Array.from(
      svg.querySelectorAll<SVGEllipseElement>(".ecosystem-orbit"),
      (ring) => ({
        cx: ring.cx.baseVal.value,
        cy: ring.cy.baseVal.value,
        rx: ring.rx.baseVal.value,
        ry: ring.ry.baseVal.value,
        stroke: getComputedStyle(ring).stroke,
      }),
    );
    return { width, height, rings };
  });

  expect(geometry.rings).toHaveLength(4);
  expect(
    geometry.rings.every(
      (ring, index) =>
        ring.cx === geometry.width / 2 &&
        Math.abs(ring.cy - geometry.height / 2) <= 1 &&
        ring.cx - ring.rx > 0 &&
        ring.cx + ring.rx < geometry.width &&
        ring.cy - ring.ry > 0 &&
        ring.cy + ring.ry < geometry.height &&
        ring.stroke !== "none" &&
        (index === 0 ||
          (ring.rx > geometry.rings[index - 1].rx &&
            ring.ry > geometry.rings[index - 1].ry)),
    ),
  ).toBe(true);

  const rings = page.locator(".ecosystem-orbit");
  const motion = await rings.evaluateAll((nodes) =>
    nodes.map((node) => {
      const animation = node.getAnimations()[0];
      if (!animation) return null;

      const duration = Number(animation.effect?.getTiming().duration);
      animation.currentTime = 0;
      const start = getComputedStyle(node).strokeDashoffset;
      animation.currentTime = duration / 8;
      const later = getComputedStyle(node).strokeDashoffset;
      return { duration, start, later };
    }),
  );
  expect(motion.map((ring) => ring?.duration)).toEqual([
    6500, 8000, 9500, 11000,
  ]);
  expect(motion.every((ring) => ring?.start !== ring?.later)).toBe(true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(async () =>
      rings.evaluateAll((nodes) =>
        nodes.every((node) => getComputedStyle(node).animationName === "none"),
      ),
    )
    .toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileWidth = await page.evaluate(
    () => document.documentElement.scrollWidth,
  );
  expect(mobileWidth).toBeLessThanOrEqual(390);
});

test("all five ecosystem cards drift and respect reduced motion", async ({
  page,
}) => {
  await page.goto("/");

  const cards = page.locator(".ecosystem-node");
  await expect(cards).toHaveCount(5);

  const transforms = () =>
    cards.evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).transform),
    );

  const motion = await cards.evaluateAll((nodes) =>
    nodes.map((node) => {
      const animation = node.getAnimations()[0];
      if (!animation)
        return { duration: null, positions: ["none", "none", "none"] };

      const duration = animation.effect?.getTiming().duration;
      const positions = [0, 0.25, 0.5].map((fraction) => {
        animation.currentTime = Number(duration) * fraction;
        return getComputedStyle(node).transform;
      });
      return { duration, positions };
    }),
  );
  expect(motion.map(({ duration }) => duration)).toEqual(Array(5).fill(3000));
  expect(motion.every(({ positions }) => new Set(positions).size > 1)).toBe(
    true,
  );

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(async () =>
      cards.evaluateAll((nodes) =>
        nodes.every((node) => getComputedStyle(node).animationName === "none"),
      ),
    )
    .toBe(true);
  expect(await transforms()).toEqual(Array(5).fill("none"));
});
