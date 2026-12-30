const request = require("supertest");
const app = require("./app");

test("GET /api/health returns ok", async () => {
  const res = await request(app).get("/api/health");
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ status: "ok" });
});

test("unknown route returns 404", async () => {
  const res = await request(app).get("/does-not-exist");
  expect(res.statusCode).toBe(404);
});
