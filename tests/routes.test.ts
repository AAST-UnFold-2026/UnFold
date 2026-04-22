import assert from "node:assert/strict";
import test from "node:test";
import { getDashboardRoute, getProfileRoute, getSettingsRoute } from "../src/lib/routes";

test("routes: student defaults", () => {
  assert.equal(getDashboardRoute("student"), "/student/dashboard");
  assert.equal(getProfileRoute("student"), "/student/profile");
  assert.equal(getSettingsRoute("student"), "/student/profile");
});

test("routes: company paths", () => {
  assert.equal(getDashboardRoute("company"), "/company/dashboard");
  assert.equal(getProfileRoute("company"), "/company/profile");
  assert.equal(getSettingsRoute("company"), "/company/profile");
});

test("routes: admin and unknown roles fall back safely", () => {
  assert.equal(getDashboardRoute("admin"), "/student/dashboard");
  assert.equal(getProfileRoute("admin"), "/student/profile");
  assert.equal(getDashboardRoute(undefined), "/student/dashboard");
});
