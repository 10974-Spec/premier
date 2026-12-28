import { expect, test } from "@playwright/test";

const routes: [string, RegExp][] = [
  ["/", /Transforming businesses/i],
  ["/about", /Founded on purpose/i],
  ["/services", /Consulting that starts with leadership/i],
  ["/services/executive-coaching-mentorship", /Executive Coaching/i],
  ["/books", /Books by Churchill Okore/i],
  ["/books/the-leadership-edge", /The Leadership Edge/i],
  ["/blog", /Thinking on leadership/i],
  ["/blog/leadership-in-africa", /Future of Leadership/i],
  ["/booking", /Tell us what you are working on/i],
  ["/contact", /Get in touch/i],
  ["/faq", /Questions, answered plainly/i],
  ["/privacy", /How GLC handles/i],
  ["/terms", /plain-English terms/i],
  ["/admin", /Admin/i],
  ["/no-such-page", /wandered off the map/i],
];

for (const [path, heading] of routes) {
  test(`route ${path} renders`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
  });
}

test("blog search filters articles", async ({ page }) => {
  await page.goto("/blog");
  await page.getByLabel("Search articles").fill("culture");
  await expect(page.getByText(/Role of Culture/i).first()).toBeVisible();
});

test("booking validation blocks an empty submit", async ({ page }) => {
  await page.goto("/booking");
  await page.getByRole("button", { name: /Request consultation/i }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
});
