import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { App } from "../src/App";
import { formatBrief, initialBrief, validate } from "../src/brief";
import { findSamples } from "../src/library";
import { libraryName, services } from "../src/services";

const html = renderToString(createElement(App));
test("section anchors, skip link, field labels and controls resolve to unique targets", () => {
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const ref of html.matchAll(
    /(?:href="#|(?:for|aria-controls|aria-labelledby|aria-describedby)=")([^"]+)"/g,
  ))
    assert.ok(ids.includes(ref[1]), ref[1]);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.equal(html.match(/href="https:\/\/zionmediait.com\/"/g)?.length, 2);
});
test("every image has alt text and responsive sources exist on disk", () => {
  const images = [...html.matchAll(/<img [^>]+>/g)].map((m) => m[0]);
  assert.ok(images.length >= 9);
  const paths = images.map((img) => {
    assert.match(img, /alt="[^"]*"/);
    return img.match(/src="([^"]+)"/)?.[1];
  });
  assert.equal(paths.length, new Set(paths).size);
  for (const file of html.matchAll(/\/media\/[\w-]+\.webp/g))
    assert.ok(existsSync(`public${file[0]}`), file[0]);
  assert.ok(existsSync("public/social.jpg"));
  assert.ok(readFileSync("index.html", "utf8").includes('lang="en-CA"'));
});
test("all four service descriptions and the pilot are available in initial HTML", () => {
  for (const item of services) for (const point of item.details) assert.ok(html.includes(point));
  assert.match(html, /Proposed pilot/);
  assert.match(html, /no live AI service/);
});
test("search understands title, transcript, multi-word and location queries", () => {
  assert.equal(findSamples("", "All").length, 3);
  assert.equal(findSamples("  Staff    onboarding ", "All")[0]?.position, "05:20");
  assert.equal(findSamples("microphone SOUND", "All")[0]?.position, "12:40");
  assert.equal(findSamples("accessible exits", "Document")[0]?.position, "Page 2");
  assert.equal(findSamples("page 2", "All").length, 1);
  assert.equal(findSamples("", "Recording").length, 2);
  assert.equal(findSamples("safety", "Recording").length, 0);
  assert.equal(findSamples("<script>", "All").length, 0);
});
const input = {
  ...initialBrief,
  organization: "Example",
  contactName: "QA",
  email: "qa@example.ca",
  service: libraryName,
  details: "A workshop in May",
};
test("required fields, whitespace, invalid email and unknown service are rejected", () => {
  assert.equal(Object.keys(validate(initialBrief)).length, 5);
  assert.ok(validate({ ...input, details: "  " }).details);
  assert.ok(validate({ ...input, email: "a@b" }).email);
  assert.ok(validate({ ...input, service: "bogus" }).service);
  assert.deepEqual(validate(input), {});
});
test("phone is optional unless a call is requested", () => {
  assert.ok(validate({ ...input, method: "Phone" }).phone);
  assert.ok(validate({ ...input, phone: "ext 2" }).phone);
  assert.deepEqual(validate({ ...input, method: "Phone", phone: "+1 (403) 555-0101 ext. 9" }), {});
});
test("brief is plain text with the visitor's selection and honest local-only status", () => {
  for (const { title } of services) {
    const draft = formatBrief({ ...input, service: title, method: "Email" });
    for (const value of [
      input.email,
      input.contactName,
      input.organization,
      input.details,
      title,
      "Preferred contact — Email",
      "has not been sent",
    ])
      assert.ok(draft.includes(value));
    assert.ok(!draft.includes("Phone —"));
  }
  assert.ok(formatBrief(input).includes(libraryName));
});
