const TelegramBot = require("node-telegram-bot-api");
const commands = require("../libs/commands");
const { helpTextmessage, InvalidCommand } = require("../libs/help");
class Bot extends TelegramBot {
  constructor(token, options) {
    super(token, options);
    this.on("message", (data) => {
      console.log(`Invalid Text From ${data.from.username} => ${data.text} `);
      const isInCommand = Object.values(commands).some((keyword) =>
        keyword.test(data.text)
      );
      if (!isInCommand) {
        this.sendMessage(data.from.id, InvalidCommand, {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "Panduan Pengguna",
                  callback_data: "go_to_!help",
                },
              ],
            ],
          },
        });
      }
    });
    this.on("callback_query", (callback) => {
      const callbackName = callback.data;
      if (callbackName == "go_to_!help") {
        this.sendMessage(callback.data.from.id, helpTextmessage);
      }
    });
  }
  getSticker() {
    this.on("sticker", (data) => {
      console.log("getSticker Executed by " + data.from.username);
      this.sendMessage(data.from.id, data.sticker.emoji);
    });
  }
  getGreeting() {
    this.onText(commands.greeting, (data) => {
      console.log("getGreeting Executed by " + data.from.username);
      this.sendMessage(data.from.id, "Haloo Sayanggkuu !!!");
    });
  }
  getFollow() {
    this.onText(commands.follow, (data, after) => {
      console.log("getFollow Executed by " + data.from.username);
      this.sendMessage(data.from.id, `Your text Is : ${after[1]}`);
    });
  }
  sendQuotes() {
    this.onText(commands.quote, async (data) => {
      console.log("getQuotes Executed by " + data.from.username);
      const quotesEndPoint = "https://api.kanye.rest/";
      try {
        const ApiCall = await fetch(quotesEndPoint);
        const { quote } = await ApiCall.json();

        this.sendMessage(data.from.id, quote);
      } catch (error) {
        this.sendMessage(
          data.from.id,
          "Sorry, maybe the API is having problems.\nMaybe you can try again. "
        );
      }
    });
  }
  sendNews() {
    this.onText(commands.news, async (data) => {
      console.log("sendNews Executed by " + data.from.username);
      const newsEndPoint = "https://jakpost.vercel.app/api/category/indonesia";
      try {
        this.sendMessage(data.from.id, "Wait For Second");
        const apiCall = await fetch(newsEndPoint);
        const response = await apiCall.json();
        console.log(response);
        const maxLenghtOfNews = 3;
        for (let i = 0; i < maxLenghtOfNews; i++) {
          const news = response.posts[i];
          const { title, image, headline, pusblised_at } = news;
          this.sendPhoto(data.from.id, image, {
            caption: `Judul : ${title} \n\nHeadline : ${headline}\n\n Publish Time : ${pusblised_at}`,
          });
        }
      } catch (error) {
        console.error(error);
      }
    });
  }
  sendAnything() {
    this.on("message", async (data) => {
      console.log("sendAnything Executed by " + data.from.username);
      if (data.text !== "!halo") {
        const botProfile = await this.getMe();
        this.sendMessage(
          data.from.id,
          `Hai , My Name is ${botProfile.first_name} ! \nwhat can i help for you ? (This project is for training my self , and Train my english language)`
        );
      }
    });
  }
  sendQuake() {
    this.onText(commands.quake, async (data) => {
      console.log("sendQuake Executed by " + data.from.username);
      const quakeEndPoint =
        "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json";
      try {
        const apiCall = await fetch(quakeEndPoint);
        const response = await apiCall.json();
        console.log(response);
        const { gempa } = response.Infogempa;
        const { Wilayah, Magnitude, Jam, Tanggal, Shakemap } = gempa;
        const shakeMapURL = "https://data.bmkg.go.id/DataMKG/TEWS/" + Shakemap;
        this.sendPhoto(data.from.id, shakeMapURL, {
          caption: `
            New Informations About Quake ${Tanggal} :\n
            Wilayah : ${Wilayah} \n
            Magnitude : ${Magnitude}\n
            Jam : ${Jam}\n
            
            `,
        });
      } catch (error) {
        console.error(error);
      }
    });
  }
  sendHelp() {
    this.onText(commands.help, async (data) => {
      this.sendMessage(data.from.id, helpTextmessage);
    });
  }
}
module.exports = Bot;
