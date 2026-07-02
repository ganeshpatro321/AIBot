const assert = require("assert");
const fs = require("fs");
const path = require("path");

const chatbotHtmlPath = path.join(__dirname, "..", "ChatBot.html");
const chatbotHtml = fs.readFileSync(chatbotHtmlPath, "utf8");

assert.match(
  chatbotHtml,
  /<input id="speech" type="text">/,
  "ChatBot.html should include the speech input.",
);

assert.match(
  chatbotHtml,
  /<button id="rec" class="btn">Speak<\/button>/,
  "ChatBot.html should include the recognition button.",
);

assert.match(
  chatbotHtml,
  /function send\(\)/,
  "ChatBot.html should define the send function.",
);

assert.match(
  chatbotHtml,
  /function prepareResponse\(val\)/,
  "ChatBot.html should define the response formatter.",
);

console.log("chatbot.test.js passed");
