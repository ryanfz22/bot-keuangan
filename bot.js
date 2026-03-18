const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

const bot = new TelegramBot('8620577981:AAFVm9YXLPWqKLCoiA__t6fVxXJdpIf3pBI', { polling: true });

const SHEET_URL = "https://script.google.com/macros/s/AKfycbx1iL85pAclFLhwRwVvq0HBwKmXwFPV9cM-SMNbx6jzRaTPuCXLfmqoc-A6ICuqw8y_hQ/exec";

bot.on('message', async (msg) => {
  const text = msg.text.toLowerCase();

  let tipe = text.includes("gaji") ? "Masuk" : "Keluar";
  let nominal = text.match(/\d+/g)?.[0] || 0;
  let ket = text;

  try {
    await axios.post(SHEET_URL, {
      tipe,
      nominal,
      ket
    });

    console.log("✅ berhasil kirim ke sheets");

    bot.sendMessage(msg.chat.id, "✔️ Masuk laporan!");
  } catch (err) {
    console.log("❌ error:", err.message);

    bot.sendMessage(msg.chat.id, "❌ gagal kirim ke sheets");
  }
});