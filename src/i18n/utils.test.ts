import { test } from "node:test";
import assert from "node:assert/strict";
import { getLang, localePath, altLangPath } from "./utils.ts";

test("getLang", () => {
  assert.equal(getLang(new URL("https://x/")), "en");
  assert.equal(getLang(new URL("https://x/fr/")), "fr");
  assert.equal(getLang(new URL("https://x/fr")), "fr");
  assert.equal(getLang(new URL("https://x/projects/fresh/")), "en");
  assert.equal(getLang(new URL("https://x/frames/")), "en");
});

test("localePath", () => {
  assert.equal(localePath("en", "/about/"), "/about/");
  assert.equal(localePath("fr", "/about/"), "/fr/about/");
  assert.equal(localePath("fr", "/"), "/fr/");
});

test("altLangPath", () => {
  assert.equal(altLangPath("/"), "/fr/");
  assert.equal(altLangPath("/projects/mocha/"), "/fr/projects/mocha/");
  assert.equal(altLangPath("/fr/"), "/");
  assert.equal(altLangPath("/fr/labs/"), "/labs/");
  assert.equal(altLangPath("/frames/"), "/fr/frames/");
});
