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

test.describe("Sprint 1 — ILAP routes", () => {
  test("register page loads", async ({ page }) => {
    await page.goto("/register");
    await expect(page).toHaveTitle(/PaperTrail/i);
    await expect(page.getByRole("heading")).toBeVisible();
  });

  test("dashboard redirects to login when unauthenticated", async ({ page }) => {
    const res = await page.goto("/dashboard");
    // Middleware redirects → ends up at /login
    expect(page.url()).toContain("/login");
    expect(res?.status()).toBeLessThan(400);
  });

  test("onboarding redirects to login when unauthenticated", async ({ page }) => {
    await page.goto("/onboarding");
    expect(page.url()).toContain("/login");
  });

  test("practice setup page loads", async ({ page }) => {
    await page.goto("/practice/setup");
    await expect(page).toHaveTitle(/PaperTrail/i);
    await expect(page.getByRole("heading")).toBeVisible();
  });

  test("practice session page loads with no questions", async ({ page }) => {
    await page.goto("/practice/session");
    await expect(page).toHaveTitle(/PaperTrail/i);
  });

  test("practice session page loads with valid question ids", async ({ page }) => {
    await page.goto("/practice/session?q=p1-quad-01,p1-diff-01");
    await expect(page).toHaveTitle(/PaperTrail/i);
    // Question prompt area should be visible
    await expect(page.getByText("1 / 2")).toBeVisible();
  });
});

test.describe("Sprint 2 — Admin, Assignments, Teacher", () => {
  test("admin redirects to login when unauthenticated", async ({ page }) => {
    await page.goto("/admin");
    expect(page.url()).toContain("/login");
  });

  test("assignments redirects to login when unauthenticated", async ({ page }) => {
    await page.goto("/assignments");
    expect(page.url()).toContain("/login");
  });

  test("teacher assignments redirects to login when unauthenticated", async ({ page }) => {
    await page.goto("/teacher/assignments");
    expect(page.url()).toContain("/login");
  });

  test("teacher assignments new redirects to login when unauthenticated", async ({ page }) => {
    await page.goto("/teacher/assignments/new");
    expect(page.url()).toContain("/login");
  });

  test("assignment detail redirects to login when unauthenticated", async ({ page }) => {
    const res = await page.goto("/assignments/00000000-0000-0000-0000-000000000000");
    // Middleware redirects unauthenticated requests to login — never 5xx
    expect(page.url()).toContain("/login");
    expect(res?.status()).toBeLessThan(500);
  });

  test("teacher assignment detail redirects to login when unauthenticated", async ({ page }) => {
    await page.goto("/teacher/assignments/00000000-0000-0000-0000-000000000000");
    expect(page.url()).toContain("/login");
  });

  test("mark API accepts assignmentId in body", async ({ request }) => {
    // Valid UUID format is accepted; actual DB write fails (no session) but is non-fatal.
    const res = await request.post("/api/mark", {
      data: {
        questionId: "p1-quad-01",
        answerText: "2(x-3)^2 - 11",
        images: [],
        assignmentId: "00000000-0000-0000-0000-000000000000",
      },
    });
    // Should not 400 due to assignmentId presence — marking proceeds normally.
    // May be 200 (AI live) or 502 (no key in test env) but NOT 400 from assignment validation.
    expect(res.status()).not.toBe(400);
  });

  test("mark API ignores malformed assignmentId", async ({ request }) => {
    // A non-UUID assignmentId is silently dropped — the route should not reject the request.
    const res = await request.post("/api/mark", {
      data: {
        questionId: "p1-quad-01",
        answerText: "2(x-3)^2 - 11",
        images: [],
        assignmentId: "not-a-uuid",
      },
    });
    expect(res.status()).not.toBe(400);
  });
});
