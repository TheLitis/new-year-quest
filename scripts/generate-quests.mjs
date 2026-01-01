import fs from "fs";
import path from "path";
import crypto from "crypto";

const normalize = (value) => value.trim().toLowerCase().replace(/\s+/g, " ");
const hash = (salt, answer) =>
  crypto.createHash("sha256").update(salt + ":" + normalize(answer)).digest("hex");

const riddleDays = {
  1: {
    title: "Первый снежный пароль",
    intro: "Стартуем с короткой загадки, чтобы открыть путь.",
    riddle: "Он мягко падает ночью, белый и легкий, тает в ладонях.",
    hint: "Ответ одно слово на английском.",
    answer: "snow",
    reward: {
      title: "Северный огонек",
      message: "Ты разогрел квест. Пусть каждый шаг будет легким как снег.",
    },
  },
  4: {
    title: "Огонек в окне",
    intro: "Немного уюта перед следующим шагом.",
    riddle: "Стоит в подсвечнике, горит и освещает вечер.",
    hint: "Слово на английском.",
    answer: "candle",
    reward: {
      title: "Теплый свет",
      message: "Пусть эта искра освещает весь путь до праздника.",
    },
  },
  7: {
    title: "Небесная метка",
    intro: "Загадка про ночной небосвод.",
    riddle: "Ее видно ночью, она мерцает и загадывает желания.",
    hint: "Ответ на английском.",
    answer: "star",
    reward: {
      title: "Звездный след",
      message: "Желания ближе, чем кажется.",
    },
  },
  10: {
    title: "Сезон перемен",
    intro: "Слово, которое приносит мороз и белые улицы.",
    riddle: "Холодный сезон, когда город укрывается белым.",
    hint: "Ответ на английском.",
    answer: "winter",
    reward: {
      title: "Хрустальный воздух",
      message: "Зимний ритм пойман — двигаемся дальше.",
    },
  },
  13: {
    title: "Мелодия праздника",
    intro: "Прислушайся к звону.",
    riddle: "Она звонит на елке и в руках.",
    hint: "Ответ на английском.",
    answer: "bell",
    reward: {
      title: "Праздничный звон",
      message: "Звук праздника уже рядом.",
    },
  },
  16: {
    title: "Скрытый сюрприз",
    intro: "Время подумать о подарках.",
    riddle: "Его кладут под елку и оборачивают лентой.",
    hint: "Ответ на английском.",
    answer: "gift",
    reward: {
      title: "Теплый сюрприз",
      message: "Пусть каждый подарок будет с заботой.",
    },
  },
  19: {
    title: "Зеленая королева",
    intro: "Что приносит аромат леса?",
    riddle: "Стоит в доме, пахнет лесом, украшается огнями.",
    hint: "Ответ на английском.",
    answer: "tree",
    reward: {
      title: "Лесной аромат",
      message: "Главный символ праздника найден.",
    },
  },
  22: {
    title: "Какао-пауза",
    intro: "Небольшая сладкая загадка.",
    riddle: "Горячий напиток с молоком и сладостью.",
    hint: "Ответ на английском.",
    answer: "cocoa",
    reward: {
      title: "Сладкая пауза",
      message: "Согревайся и продолжай квест.",
    },
  },
};

const memoryDays = {
  2: {
    title: "Зимние вещи",
    intro: "Собери пары и согрей память.",
    prompt: "Найди пары зимних предметов.",
    pairs: ["mittens", "scarf", "cocoa", "lantern", "sleigh", "bells"],
    reward: {
      title: "Теплый шарф",
      message: "Память включена. День открыт.",
    },
  },
  5: {
    title: "Праздничный набор",
    intro: "Пора собрать детали праздника.",
    prompt: "Собери пары праздничных символов.",
    pairs: ["cookies", "garland", "giftwrap", "calendar", "crackers"],
    reward: {
      title: "Сахарный след",
      message: "Праздничный набор собран.",
    },
  },
  8: {
    title: "Снежные пары",
    intro: "Небольшая разминка памяти.",
    prompt: "Совмести пары зимних ассоциаций.",
    pairs: ["snowman", "sparkle", "fireplace", "wreath"],
    reward: {
      title: "Пушистый комок",
      message: "Зимние пары совпали.",
    },
  },
  11: {
    title: "Почта праздника",
    intro: "Письма и открытки требуют внимания.",
    prompt: "Найди пары праздничных слов.",
    pairs: ["carol", "postcard", "mittens", "socks", "globe"],
    reward: {
      title: "Открытка счастья",
      message: "Пары готовы, вперед!",
    },
  },
  14: {
    title: "Искры хвои",
    intro: "Вспоминаем запах хвои и огней.",
    prompt: "Найди пары зимних деталей.",
    pairs: ["pine", "candle", "sled", "star", "snowflake", "mug"],
    reward: {
      title: "Искры хвои",
      message: "Узоры найдены, продолжай квест.",
    },
  },
  17: {
    title: "Пряничный вечер",
    intro: "Время сладких пар.",
    prompt: "Собери пары теплых ассоциаций.",
    pairs: ["train", "gingerbread", "mistletoe", "ribbon"],
    reward: {
      title: "Пряничное настроение",
      message: "Карточки совпали.",
    },
  },
  20: {
    title: "Домашний уют",
    intro: "Собери вещи для уютного вечера.",
    prompt: "Найди пары предметов у камина.",
    pairs: ["toast", "cocoa", "bells", "story", "gloves"],
    reward: {
      title: "Домашний уют",
      message: "Теплый набор готов.",
    },
  },
  23: {
    title: "Ночная мелодия",
    intro: "Финальные пары перед праздником.",
    prompt: "Собери пары из ночного плейлиста.",
    pairs: ["celebrate", "lights", "music", "lantern"],
    reward: {
      title: "Ночная мелодия",
      message: "Финальные пары сложились.",
    },
  },
};

const eggDays = {
  3: {
    title: "Спрятанная искра",
    intro: "На странице спрятан мини-символ.",
    prompt: "Найди и нажми на скрытый элемент.",
    reward: {
      title: "Искра дня",
      message: "Ты внимателен к деталям.",
    },
  },
  6: {
    title: "Ледяной след",
    intro: "Среди фигур спрятан мини-след.",
    prompt: "Найди и нажми на пасхалку.",
    reward: {
      title: "Ледяной след",
      message: "Пасхалка поймана.",
    },
  },
  9: {
    title: "Тайный пиксель",
    intro: "Где-то на экране спрятан сигнал.",
    prompt: "Найди скрытый элемент на панели.",
    reward: {
      title: "Скрытая искра",
      message: "Мини-секрет найден.",
    },
  },
  12: {
    title: "Огонек в тишине",
    intro: "Почти середина квеста — время внимательности.",
    prompt: "Найди крошечный элемент и нажми на него.",
    reward: {
      title: "Двенадцатый огонек",
      message: "Ты заметил деталь.",
    },
  },
  15: {
    title: "Снежный пиксель",
    intro: "Пасхалка спрятана в зимнем рисунке.",
    prompt: "Найди скрытую точку и нажми.",
    reward: {
      title: "Снежный пиксель",
      message: "Скрытый элемент активирован.",
    },
  },
  18: {
    title: "Тихая вспышка",
    intro: "Маленькая вспышка ждет твоего клика.",
    prompt: "Найди спрятанный элемент на сцене.",
    reward: {
      title: "Тихая вспышка",
      message: "Пасхалка найдена.",
    },
  },
  21: {
    title: "Ледяной знак",
    intro: "Еще один символ спрятан среди форм.",
    prompt: "Найди и нажми на скрытый знак.",
    reward: {
      title: "Ледяной знак",
      message: "Финальный штрих найден.",
    },
  },
  24: {
    title: "Новогодняя звезда",
    intro: "Финальный день — ищем последнюю искру.",
    prompt: "Найди и нажми на финальную пасхалку.",
    reward: {
      title: "Финальная звезда",
      message: "Секрет открыт. С Новым годом!",
    },
  },
};

const outputDir = path.join(process.cwd(), "src", "quests");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

for (let day = 1; day <= 24; day += 1) {
  const dayKey = day.toString().padStart(2, "0");
  let data;
  if (riddleDays[day]) {
    const entry = riddleDays[day];
    const salt = `nyq-2026-day${dayKey}`;
    data = {
      day,
      title: entry.title,
      type: "riddle",
      intro: entry.intro,
      riddle: entry.riddle,
      hint: entry.hint,
      salt,
      answerHash: hash(salt, entry.answer),
      reward: entry.reward,
    };
  } else if (memoryDays[day]) {
    const entry = memoryDays[day];
    data = {
      day,
      title: entry.title,
      type: "memory",
      intro: entry.intro,
      prompt: entry.prompt,
      pairs: entry.pairs,
      reward: entry.reward,
    };
  } else if (eggDays[day]) {
    const entry = eggDays[day];
    data = {
      day,
      title: entry.title,
      type: "find-easter-egg",
      intro: entry.intro,
      prompt: entry.prompt,
      reward: entry.reward,
    };
  } else {
    throw new Error(`Missing config for day ${day}`);
  }

  const outputPath = path.join(outputDir, `day-${dayKey}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2) + "\n");
}
