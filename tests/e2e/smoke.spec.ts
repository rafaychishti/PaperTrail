import { test, expect } from "@playwright/test";

// PaperTrail smoke tests — verify the existing application loads and core
// routes respond correctly. These run before any ILAP feature work begins
// and must continue to pass throughout implementation.

test.describe("Health and navigation", () => {
  test("health endpoint returns ok", async ({ request }) => {
    const res = await request.get("/api/health");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("status");
    expect(body.status).toBe("ok");
  });

  test("home page loads", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/PaperTrail/i);
    // The question list heading must be visible.
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("login page loads", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading")).toBeVisible();
  });

  test("progress page loads", async ({ page }) => {
    await page.goto("/progress");
    await expect(page).toHaveTitle(/PaperTrail/i);
  });

  test("custom practice page loads", async ({ page }) => {
    await page.goto("/practice/custom");
    await expect(page).toHaveTitle(/PaperTrail/i);
  });

  test("404 returns not-found page", async ({ page }) => {
    const res = await page.goto("/this-does-not-exist");
    expect(res?.status()).toBe(404);
  });
});

test.describe("Mark API — input validation", () => {
  test("rejects empty payload with 400", async ({ request }) => {
    const res = await request.post("/api/mark", {
      // p1-quad-01 is a valid built-in question; empty answer + no images → 400
      data: { questionId: "p1-quad-01", answerText: "", images: [] },
    });
    expect(res.status()).toBe(400);
  });

  test("rejects unknown question id with 404", async ({ request }) => {
    const res = await request.post("/api/mark", {
      data: { questionId: "does-not-exist", answerText: "some answer", images: [] },
    });
    expect(res.status()).toBe(404);
  });
});

test.describe("Flag API — input validation", () => {
  test("rejects flag with no attempt id", async ({ request }) => {
    const res = await request.post("/api/flag", {
      data: { pointId: "M1", note: "test" },
    });
    expect([400, 422]).toContain(res.status());
  });
});
