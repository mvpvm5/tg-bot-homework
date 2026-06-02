import { Bot } from "grammy";

// Отримуємо токен зі змінних оточення (.env)
const token = process.env.BOT_TOKEN;

if (!token) {
  console.error("Помилка: BOT_TOKEN не знайдено в .env файлі!");
  process.exit(1);
}

// Ініціалізуємо бота
const bot = new Bot(token);

// 1. Команда /start
bot.command("start", (ctx) => {
  ctx.reply(
    "Привіт! 🤖 Я твій перший Telegram-бот, створений за допомогою Bun та grammY.\n" +
    "Я вмію відповідати на команди та повторювати твої повідомлення. Напиши /help, щоб дізнатися більше!"
  );
});

// 2. Команда /help
bot.command("help", (ctx) => {
  ctx.reply(
    "Доступні команди:\n" +
    "/start - Запустити бота та отримати вітання\n" +
    "/help - Показати це меню допомоги\n" +
    "/joke - Розповісти випадковий IT-жарт 🎭"
  );
});

// 3. Власна команда /joke (з виправленим захистом від undefined)
bot.command("joke", (ctx) => {
  const jokes = [
    "Чому програмісти не люблять природу? Там забагато багів. 🐛",
    "У світі є 10 типів людей: ті, хто розуміє двійкову систему, і ті, хто ні. 🤓",
    "Програміст ставить на тумбочку дві склянки: одну з водою (якщо захоче пити), іншу порожню (якщо не захоче). 💧",
    "Зробив деплой у п'ятницю ввечері — вихідні провів у дата-центрі. 🚀🔥"
  ];
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  ctx.reply(randomJoke || "Упс! Щось пішло не так, спробуй ще раз! 🤖");
});

// 4. (Додаткова фіча ⭐) Обробка звичайного тексту (hello, привіт, help)
bot.on("message:text", async (ctx) => {
  const text = ctx.message.text.toLowerCase().trim();

  if (text === "привіт" || text === "hello") {
    await ctx.reply("Привіт-привіт! Радий тебе бачити! 👋");
    return;
  }

  if (text === "help") {
    await ctx.reply("Схоже, ти хочеш викликати допомогу. Спробуй використати команду зі слешем: /help");
    return;
  }

  // Стандартна відповідь на будь-яке інше повідомлення
  await ctx.reply(`Я отримав твоє повідомлення: "${ctx.message.text}"`);
});

// Запуск бота
console.log("Бот успішно запущений... 🚀");
bot.start();