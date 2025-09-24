require("dotenv").config();
const Bot = require("./app/Bot");
const token = process.env.TELEGRAM_TOKEN;
const options = {
  polling: true,
};

const cuybot = new Bot(token, options);
console.log("Starting VictoryBot");
const main = () => {
  console.log("Checking Features");
  cuybot.getSticker();
  cuybot.getGreeting();
  cuybot.getFollow();
  cuybot.sendQuotes();
  cuybot.sendNews();
  cuybot.sendQuake();
  cuybot.sendHelp();
  console.log("Feature Ready");
};

main();
console.log("VictoryBot Ready");
