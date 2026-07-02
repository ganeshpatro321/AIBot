const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const htmlPath = path.join(__dirname, "..", "ChatBot.html");
const html = fs.readFileSync(htmlPath, "utf8");

test("ChatBot.html exposes the main chat controls", () => {
  assert.match(html, /<input id="speech" type="text">/);
  assert.match(html, /<button id="rec" class="btn">Speak<\/button>/);
  assert.match(html, /<div id="spokenResponse" class="spoken-response">/);
});

test("ChatBot.html keeps the API.ai request configuration", () => {
  assert.match(html, /baseUrl = "https:\/\/api\.api\.ai\/v1\/"/);
  assert.match(html, /"Authorization": "Bearer " \+ accessToken/);
  assert.match(html, /sessionId: "##########"/);
});
