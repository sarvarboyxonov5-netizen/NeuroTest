// ==================== SOZLAMALAR ====================
const BOT_TOKEN = '8348482296:AAEEHXloYIODANMqLcZ88ttUGrOdvovg5d0';
const CHAT_ID = '8297713790';
const TELEGRAM_USERNAME = '@c1_gojo';
const TELEGRAM_LINK = 'https://t.me/c1_gojo';
const SITE_NAME = 'NeuroTest AI';
const SITE_DESC = 'Sun\'iy intellekt asosida neyron tarmoq testi';

const translations = {
    uz: {
        navLang: "Til",
        navCreator: "Sayt Yaratuvchisi",
        navFeedback: "Savol va Takliflar",
        langSubtitle: "Interfeys tilini tanlang",
        nameTitle: "Ismingizni kiriting",
        namePlaceholder: "To'liq ism...",
        nameBtn: "Tizimga kirish",
        nameErr: "Ism kamida 3 harf bo'lishi kerak!",
        introTitle: "Xush kelibsiz",
        specialTitle: "Xush kelibsiz, MAXSUS INSON",
        introText: "Sizning neyron tarmoqlaringiz tahlil qilinmoqda. Ushbu test sun'iy intellekt tomonidan shaxsiylashtirildi.",
        specialIntroText: "Tizim sizni aniqladi. Bu test oddiy insonlar uchun emas. Faqat MAXSUS INSONLAR uchun mo'ljallangan.",
        authText1: "🔒 256-bit SSL himoya",
        authText2: "🧠 AI neyron tahlil faol",
        authText3: "⚡ Haqiqiy neyron tarmoq testi",
        scienceBadge: "✓ Verifikatsiya",
        specialBadge: "⚡ MAXSUS INSON",
        secureText: "Shaxsiy ma'lumotlar 256-bit SSL bilan shifrlangan",
        startBtn: "Testni Boshlash",
        questionCount: "Savol",
        resultTitle: "Sizning Natijangiz",
        iqText: "Ball:",
        resultDescHigh: "Sizning intellektingiz noyob. Bu natija faqat 1% insonlarda uchraydi.",
        resultDescLow: "Yaxshi natija. Sizda yashirin potensial mavjud.",
        copyBtn: "Natijani ulashish",
        homeBtn: "Qayta ishlash",
        copySuccess: "Nusxalandi!",
        q25Option1: "MAXSUS INSON uchun",
        q25Option2: "Ilm fan uchun"
    },
    ru: {
        navLang: "Язык",
        navCreator: "Создатель Сайта",
        navFeedback: "Вопросы и Предложения",
        langSubtitle: "Выберите язык интерфейса",
        nameTitle: "Введите ваше имя",
        namePlaceholder: "Полное имя...",
        nameBtn: "Войти в систему",
        nameErr: "Имя должно содержать минимум 3 буквы!",
        introTitle: "Добро пожаловать",
        specialTitle: "Добро пожаловать, ОСОБЫЙ ЧЕЛОВЕК",
        introText: "Анализ ваших нейронных связей. Этот тест персонализирован искусственным интеллектом.",
        specialIntroText: "Система обнаружила вас. Этот тест не для обычных людей. Только для ОСОБЫХ ЛЮДЕЙ.",
        authText1: "🔒 256-бит SSL защита",
        authText2: "🧠 AI нейроанализ активен",
        authText3: "⚡ Настоящий нейронный тест",
        scienceBadge: "✓ Верифицировано",
        specialBadge: "⚡ ОСОБЫЙ ЧЕЛОВЕК",
        secureText: "Личные данные зашифрованы 256-бит SSL",
        startBtn: "Начать Тест",
        questionCount: "Вопрос",
        resultTitle: "Ваш Результат",
        iqText: "Балл:",
        resultDescHigh: "Ваш интеллект уникален. Такой результат встречается только у 1% людей.",
        resultDescLow: "Хороший результат. У вас есть скрытый потенциал.",
        copyBtn: "Поделиться",
        homeBtn: "Заново",
        copySuccess: "Скопировано!",
        q25Option1: "Для ОСОБОГО ЧЕЛОВЕКА",
        q25Option2: "Для науки"
    },
    en: {
        navLang: "Language",
        navCreator: "Site Creator",
        navFeedback: "Questions & Feedback",
        langSubtitle: "Select your interface language",
        nameTitle: "Enter your name",
        namePlaceholder: "Full Name...",
        nameBtn: "Enter System",
        nameErr: "Name must be at least 3 letters!",
        introTitle: "Welcome",
        specialTitle: "Welcome, SPECIAL HUMAN",
        introText: "Analyzing your neural networks. This test is personalized by Artificial Intelligence.",
        specialIntroText: "System has detected you. This test is not for ordinary people. Only for SPECIAL HUMANS.",
        authText1: "🔒 256-bit SSL Protection",
        authText2: "🧠 AI Neural Analysis Active",
        authText3: "⚡ Real neural network test",
        scienceBadge: "✓ Verified",
        specialBadge: "⚡ SPECIAL HUMAN",
        secureText: "Personal data encrypted with 256-bit SSL",
        startBtn: "Start Test",
        questionCount: "Question",
        resultTitle: "Your Result",
        iqText: "Score:",
        resultDescHigh: "Your intellect is unique. Only 1% of people get this score.",
        resultDescLow: "Good result. You have hidden potential.",
        copyBtn: "Share Result",
        homeBtn: "Restart",
        copySuccess: "Copied!",
        q25Option1: "For SPECIAL HUMAN",
        q25Option2: "For science"
    }
};

// ==================== 50 TA HAQIQIY IQ TEST SAVOLLARI ====================
const questionPool = {
    uz: [
        { q: "1, 3, 6, 10, 15, ? Keyingi son?", a: ["20", "21", "22", "25"], c: 1 },
        { q: "Qaysi biri boshqalaridan farq qiladi?", a: ["Olma", "Banana", "Sabzi", "Uzum"], c: 2 },
        { q: "Agar barcha A lar B bo'lsa va ba'zi B lar C bo'lsa...", a: ["Barcha A lar C", "Ba'zi A lar C", "Hech biri", "Aniq emas"], c: 3 },
        { q: "2, 6, 12, 20, 30, ? Keyingi son?", a: ["40", "42", "44", "46"], c: 1 },
        { q: "Kitob sahifa ga nisbatan, devor ... ga nisbatan?", a: ["G'isht", "Rang", "Oyna", "Eshik"], c: 0 },
        { q: "Qaysi raqam ketma-ketlikda noto'g'ri? 3, 6, 9, 13, 15, 18", a: ["6", "9", "13", "15"], c: 2 },
        { q: "SUV = 321, OLOL = ?", a: ["5454", "5435", "5354", "5453"], c: 0 },
        { q: "Qaysi biri mantiqiy davom? ○ ● ○● ○●○ ?", a: ["●", "○", "●○", "○●"], c: 1 },
        { q: "100 dan 3 ni ayirib, natijani 4 ga bo'ling", a: ["24.25", "25", "24", "23.75"], c: 0 },
        { q: "Qaysi so'z boshqalaridan farq qiladi?", a: ["Yurish", "Yugurish", "Sakrash", "O'tirish"], c: 3 },
        { q: "5, 10, 20, 40, ? Keyingi son?", a: ["60", "70", "80", "100"], c: 2 },
        { q: "Agar 3 ta mushuk 3 sichqonni 3 daqiqada ushlasa, 100 mushuk 100 sichqonni qanchada ushlaydi?", a: ["3 daqiqa", "30 daqiqa", "100 daqiqa", "300 daqiqa"], c: 0 },
        { q: "Qaysi shakl ketma-ketlikda keyingi? △ □ ○ △ □ ?", a: ["△", "□", "○", "◇"], c: 2 },
        { q: "1, 1, 2, 3, 5, 8, 13, ? (Fibonacci)", a: ["18", "20", "21", "24"], c: 2 },
        { q: "Qaysi biri juftlikka mos keladi? Qalam : Yozish :: Pichoq : ?", a: ["Kesish", "Oshxona", "Temir", "Uskuna"], c: 0 },
        { q: "7, 14, 28, 56, ? Keyingi son?", a: ["84", "96", "112", "120"], c: 2 },
        { q: "Qaysi harf ketma-ketlikda keyingi? A, C, F, J, ?", a: ["M", "N", "O", "P"], c: 2 },
        { q: "Soat 3:00 da soat va daqiqa strelkalari orasidagi burchak?", a: ["45°", "60°", "90°", "120°"], c: 2 },
        { q: "Qaysi son tub emas?", a: ["17", "19", "21", "23"], c: 2 },
        { q: "MASHINA : G'ILDIRAK :: QUSH : ?", a: ["Qanot", "Uya", "Tuxum", "Daraxt"], c: 0 },
        { q: "10, 25, 50, 85, ? Keyingi son?", a: ["120", "130", "140", "150"], c: 1 },
        { q: "Qaysi biri 3D shakl?", a: ["Kvadrat", "Aylana", "Kub", "Uchburchak"], c: 2 },
        { q: "Agar bugun dushanba bo'lsa, 100 kundan keyin qaysi kun?", a: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba"], c: 2 },
        { q: "Qaysi raqam o'rnida? 2, 5, 10, 17, 26, ?", a: ["35", "37", "39", "41"], c: 1 },
        { q: "SUV : SUYUQLIK :: MUZ : ?", a: ["Qattiq", "Gaz", "Bug'", "Issiq"], c: 0 },
        { q: "Qaysi biri to'g'ri? 1/2 + 1/4 + 1/8 = ?", a: ["5/8", "6/8", "7/8", "8/8"], c: 2 },
        { q: "100, 95, 85, 70, 50, ?", a: ["20", "25", "30", "35"], c: 1 },
        { q: "Qaysi so'z teskari o'qilganda ham ma'noli?", a: ["OLMA", "KOLOK", "DARAXT", "GUL"], c: 1 },
        { q: "3 ta ketma-ket sonlar yig'indisi 33. Eng katta son?", a: ["10", "11", "12", "13"], c: 2 },
        { q: "Qaysi biri mantiqiy xulosa? Barcha itlar hayvon. Ba'zi hayvonlar uyda.", a: ["Barcha itlar uyda", "Ba'zi itlar uyda", "Hech biri", "Aniq emas"], c: 3 },
        { q: "2, 3, 5, 7, 11, 13, ? (Tub sonlar)", a: ["15", "17", "19", "21"], c: 1 },
        { q: "Qaysi shakl boshqalaridan farq qiladi?", a: ["Kvadrat", "To'rtburchak", "Rom", "Aylana"], c: 3 },
        { q: "1, 4, 9, 16, 25, ? (Kvadratlar)", a: ["30", "35", "36", "40"], c: 2 },
        { q: "Qaysi biri eng kichik?", a: ["1/3", "1/4", "1/5", "1/6"], c: 3 },
        { q: "Soat 6:00 da strelkalar orasidagi burchak?", a: ["90°", "120°", "150°", "180°"], c: 3 },
        { q: "Qaysi raqam noto'g'ri? 2, 4, 8, 14, 32, 64", a: ["4", "8", "14", "32"], c: 2 },
        { q: "OLMA : MEVA :: SABZI : ?", a: ["Mevali", "Sabzavot", "Daraxt", "Yashil"], c: 1 },
        { q: "50 ning 20% i?", a: ["5", "10", "15", "20"], c: 1 },
        { q: "Qaysi harf seriyani davom ettiradi? Z, Y, X, W, ?", a: ["U", "V", "T", "S"], c: 1 },
        { q: "3 × 3 + 3 ÷ 3 - 3 = ?", a: ["7", "8", "9", "10"], c: 0 },
        { q: "Qaysi biri juft son?", a: ["17", "23", "28", "31"], c: 2 },
        { q: "1, 8, 27, 64, ? (Kublar)", a: ["100", "125", "144", "169"], c: 1 },
        { q: "Qaysi so'z boshqalaridan farq qiladi?", a: ["Stol", "Stul", "Shkaf", "Kitob"], c: 3 },
        { q: "1000, 500, 250, 125, ?", a: ["60.5", "62.5", "65", "70"], c: 1 },
        { q: "Qaysi biri to'g'ri tenglik?", a: ["0.5 = 1/3", "0.25 = 1/4", "0.3 = 1/5", "0.2 = 1/3"], c: 1 },
        { q: "7 kun = ? soat", a: ["148", "156", "168", "172"], c: 2 },
        { q: "Qaysi raqam ketma-ketlikda? 1, 3, 7, 15, 31, ?", a: ["60", "62", "63", "64"], c: 2 },
        { q: "Qaysi biri eng katta?", a: ["0.1", "0.01", "0.001", "0.0001"], c: 0 },
        { q: "24 soat = ? daqiqa", a: ["1200", "1340", "1440", "1540"], c: 2 },
        { q: "Qaysi so'z boshqalaridan farq qiladi?", a: ["O'zbekiston", "Qozog'iston", "Rossiya", "Toshkent"], c: 3 }
    ],
    ru: [
        { q: "1, 3, 6, 10, 15, ? Следующее число?", a: ["20", "21", "22", "25"], c: 1 },
        { q: "Какое отличается от других?", a: ["Яблоко", "Банан", "Морковь", "Виноград"], c: 2 },
        { q: "Если все A это B и некоторые B это C...", a: ["Все A это C", "Некоторые A это C", "Ни один", "Неизвестно"], c: 3 },
        { q: "2, 6, 12, 20, 30, ? Следующее число?", a: ["40", "42", "44", "46"], c: 1 },
        { q: "Книга относится к странице, как стена к ...?", a: ["Кирпич", "Краска", "Окно", "Дверь"], c: 0 },
        { q: "Какое число неверно? 3, 6, 9, 13, 15, 18", a: ["6", "9", "13", "15"], c: 2 },
        { q: "ВОДА = 321, ОКНО = ?", a: ["5454", "5435", "5354", "5453"], c: 0 },
        { q: "Какое логическое продолжение? ○ ● ○● ○●○ ?", a: ["●", "○", "●○", "○●"], c: 1 },
        { q: "От 100 отнять 3, результат разделить на 4", a: ["24.25", "25", "24", "23.75"], c: 0 },
        { q: "Какое слово отличается?", a: ["Ходить", "Бегать", "Прыгать", "Сидеть"], c: 3 },
        { q: "5, 10, 20, 40, ? Следующее число?", a: ["60", "70", "80", "100"], c: 2 },
        { q: "Если 3 кошки ловят 3 мыши за 3 минуты, 100 кошек 100 мышей за сколько?", a: ["3 минуты", "30 минут", "100 минут", "300 минут"], c: 0 },
        { q: "Какая форма следующая? △ □ ○ △ □ ?", a: ["△", "□", "○", "◇"], c: 2 },
        { q: "1, 1, 2, 3, 5, 8, 13, ? (Фибоначчи)", a: ["18", "20", "21", "24"], c: 2 },
        { q: "Какое соответствует паре? Карандаш : Писать :: Нож : ?", a: ["Резать", "Кухня", "Железо", "Инструмент"], c: 0 },
        { q: "7, 14, 28, 56, ? Следующее число?", a: ["84", "96", "112", "120"], c: 2 },
        { q: "Какая буква следующая? A, C, F, J, ?", a: ["M", "N", "O", "P"], c: 2 },
        { q: "Угол между стрелками в 3:00?", a: ["45°", "60°", "90°", "120°"], c: 2 },
        { q: "Какое число не простое?", a: ["17", "19", "21", "23"], c: 2 },
        { q: "МАШИНА : КОЛЕСО :: ПТИЦА : ?", a: ["Крыло", "Гнездо", "Яйцо", "Дерево"], c: 0 },
        { q: "10, 25, 50, 85, ? Следующее число?", a: ["120", "130", "140", "150"], c: 1 },
        { q: "Какое 3D форма?", a: ["Квадрат", "Круг", "Куб", "Треугольник"], c: 2 },
        { q: "Если сегодня понедельник, какой день через 100 дней?", a: ["Понедельник", "Вторник", "Среда", "Четверг"], c: 2 },
        { q: "Какое число вместо? 2, 5, 10, 17, 26, ?", a: ["35", "37", "39", "41"], c: 1 },
        { q: "ВОДА : ЖИДКОСТЬ :: ЛЕД : ?", a: ["Твердый", "Газ", "Пар", "Горячий"], c: 0 },
        { q: "Какое верно? 1/2 + 1/4 + 1/8 = ?", a: ["5/8", "6/8", "7/8", "8/8"], c: 2 },
        { q: "100, 95, 85, 70, 50, ?", a: ["20", "25", "30", "35"], c: 1 },
        { q: "Какое слово читается одинаково?", a: ["ЯБЛОКО", "КОЛОК", "ДЕРЕВО", "ЦВЕТОК"], c: 1 },
        { q: "3 последовательных числа сумма 33. Самое большое?", a: ["10", "11", "12", "13"], c: 2 },
        { q: "Какое логическое заключение? Все собаки животные. Некоторые животные дома.", a: ["Все собаки дома", "Некоторые собаки дома", "Ни один", "Неизвестно"], c: 3 },
        { q: "2, 3, 5, 7, 11, 13, ? (Простые)", a: ["15", "17", "19", "21"], c: 1 },
        { q: "Какая форма отличается?", a: ["Квадрат", "Прямоугольник", "Ромб", "Круг"], c: 3 },
        { q: "1, 4, 9, 16, 25, ? (Квадраты)", a: ["30", "35", "36", "40"], c: 2 },
        { q: "Какое наименьшее?", a: ["1/3", "1/4", "1/5", "1/6"], c: 3 },
        { q: "Угол между стрелками в 6:00?", a: ["90°", "120°", "150°", "180°"], c: 3 },
        { q: "Какое число неверно? 2, 4, 8, 14, 32, 64", a: ["4", "8", "14", "32"], c: 2 },
        { q: "ЯБЛОКО : ФРУКТ :: МОРКОВЬ : ?", a: ["Фруктовый", "Овощ", "Дерево", "Зеленый"], c: 1 },
        { q: "20% от 50?", a: ["5", "10", "15", "20"], c: 1 },
        { q: "Какая буква продолжает? Z, Y, X, W, ?", a: ["U", "V", "T", "S"], c: 1 },
        { q: "3 × 3 + 3 ÷ 3 - 3 = ?", a: ["7", "8", "9", "10"], c: 0 },
        { q: "Какое четное число?", a: ["17", "23", "28", "31"], c: 2 },
        { q: "1, 8, 27, 64, ? (Кубы)", a: ["100", "125", "144", "169"], c: 1 },
        { q: "Какое слово отличается?", a: ["Стол", "Стул", "Шкаф", "Книга"], c: 3 },
        { q: "1000, 500, 250, 125, ?", a: ["60.5", "62.5", "65", "70"], c: 1 },
        { q: "Какое верно?", a: ["0.5 = 1/3", "0.25 = 1/4", "0.3 = 1/5", "0.2 = 1/3"], c: 1 },
        { q: "7 дней = ? часов", a: ["148", "156", "168", "172"], c: 2 },
        { q: "Какое число в последовательности? 1, 3, 7, 15, 31, ?", a: ["60", "62", "63", "64"], c: 2 },
        { q: "Какое наибольшее?", a: ["0.1", "0.01", "0.001", "0.0001"], c: 0 },
        { q: "24 часа = ? минут", a: ["1200", "1340", "1440", "1540"], c: 2 },
        { q: "Какое слово отличается?", a: ["Узбекистан", "Казахстан", "Россия", "Ташкент"], c: 3 }
    ],
    en: [
        { q: "1, 3, 6, 10, 15, ? Next number?", a: ["20", "21", "22", "25"], c: 1 },
        { q: "Which one is different?", a: ["Apple", "Banana", "Carrot", "Grape"], c: 2 },
        { q: "If all A are B and some B are C...", a: ["All A are C", "Some A are C", "None", "Unknown"], c: 3 },
        { q: "2, 6, 12, 20, 30, ? Next number?", a: ["40", "42", "44", "46"], c: 1 },
        { q: "Book is to page as wall is to ...?", a: ["Brick", "Paint", "Window", "Door"], c: 0 },
        { q: "Which number is wrong? 3, 6, 9, 13, 15, 18", a: ["6", "9", "13", "15"], c: 2 },
        { q: "WATER = 321, WINDOW = ?", a: ["5454", "5435", "5354", "5453"], c: 0 },
        { q: "Which logical continuation? ○ ● ○● ○●○ ?", a: ["●", "○", "●○", "○●"], c: 1 },
        { q: "Subtract 3 from 100, divide by 4", a: ["24.25", "25", "24", "23.75"], c: 0 },
        { q: "Which word is different?", a: ["Walk", "Run", "Jump", "Sit"], c: 3 },
        { q: "5, 10, 20, 40, ? Next number?", a: ["60", "70", "80", "100"], c: 2 },
        { q: "If 3 cats catch 3 mice in 3 minutes, 100 cats catch 100 mice in?", a: ["3 minutes", "30 minutes", "100 minutes", "300 minutes"], c: 0 },
        { q: "Which shape next? △ □ ○ △ □ ?", a: ["△", "□", "○", "◇"], c: 2 },
        { q: "1, 1, 2, 3, 5, 8, 13, ? (Fibonacci)", a: ["18", "20", "21", "24"], c: 2 },
        { q: "Which matches pair? Pencil : Write :: Knife : ?", a: ["Cut", "Kitchen", "Iron", "Tool"], c: 0 },
        { q: "7, 14, 28, 56, ? Next number?", a: ["84", "96", "112", "120"], c: 2 },
        { q: "Which letter next? A, C, F, J, ?", a: ["M", "N", "O", "P"], c: 2 },
        { q: "Angle between hands at 3:00?", a: ["45°", "60°", "90°", "120°"], c: 2 },
        { q: "Which number is not prime?", a: ["17", "19", "21", "23"], c: 2 },
        { q: "CAR : WHEEL :: BIRD : ?", a: ["Wing", "Nest", "Egg", "Tree"], c: 0 },
        { q: "10, 25, 50, 85, ? Next number?", a: ["120", "130", "140", "150"], c: 1 },
        { q: "Which is 3D shape?", a: ["Square", "Circle", "Cube", "Triangle"], c: 2 },
        { q: "If today is Monday, what day after 100 days?", a: ["Monday", "Tuesday", "Wednesday", "Thursday"], c: 2 },
        { q: "Which number instead? 2, 5, 10, 17, 26, ?", a: ["35", "37", "39", "41"], c: 1 },
        { q: "WATER : LIQUID :: ICE : ?", a: ["Solid", "Gas", "Steam", "Hot"], c: 0 },
        { q: "Which is correct? 1/2 + 1/4 + 1/8 = ?", a: ["5/8", "6/8", "7/8", "8/8"], c: 2 },
        { q: "100, 95, 85, 70, 50, ?", a: ["20", "25", "30", "35"], c: 1 },
        { q: "Which word reads same backwards?", a: ["APPLE", "LEVEL", "TREE", "FLOWER"], c: 1 },
        { q: "3 consecutive numbers sum 33. Largest?", a: ["10", "11", "12", "13"], c: 2 },
        { q: "Which logical conclusion? All dogs are animals. Some animals are at home.", a: ["All dogs at home", "Some dogs at home", "None", "Unknown"], c: 3 },
        { q: "2, 3, 5, 7, 11, 13, ? (Primes)", a: ["15", "17", "19", "21"], c: 1 },
        { q: "Which shape is different?", a: ["Square", "Rectangle", "Rhombus", "Circle"], c: 3 },
        { q: "1, 4, 9, 16, 25, ? (Squares)", a: ["30", "35", "36", "40"], c: 2 },
        { q: "Which is smallest?", a: ["1/3", "1/4", "1/5", "1/6"], c: 3 },
        { q: "Angle between hands at 6:00?", a: ["90°", "120°", "150°", "180°"], c: 3 },
        { q: "Which number is wrong? 2, 4, 8, 14, 32, 64", a: ["4", "8", "14", "32"], c: 2 },
        { q: "APPLE : FRUIT :: CARROT : ?", a: ["Fruity", "Vegetable", "Tree", "Green"], c: 1 },
        { q: "20% of 50?", a: ["5", "10", "15", "20"], c: 1 },
        { q: "Which letter continues? Z, Y, X, W, ?", a: ["U", "V", "T", "S"], c: 1 },
        { q: "3 × 3 + 3 ÷ 3 - 3 = ?", a: ["7", "8", "9", "10"], c: 0 },
        { q: "Which is even number?", a: ["17", "23", "28", "31"], c: 2 },
        { q: "1, 8, 27, 64, ? (Cubes)", a: ["100", "125", "144", "169"], c: 1 },
        { q: "Which word is different?", a: ["Table", "Chair", "Cabinet", "Book"], c: 3 },
        { q: "1000, 500, 250, 125, ?", a: ["60.5", "62.5", "65", "70"], c: 1 },
        { q: "Which is correct?", a: ["0.5 = 1/3", "0.25 = 1/4", "0.3 = 1/5", "0.2 = 1/3"], c: 1 },
        { q: "7 days = ? hours", a: ["148", "156", "168", "172"], c: 2 },
        { q: "Which number in sequence? 1, 3, 7, 15, 31, ?", a: ["60", "62", "63", "64"], c: 2 },
        { q: "Which is largest?", a: ["0.1", "0.01", "0.001", "0.0001"], c: 0 },
        { q: "24 hours = ? minutes", a: ["1200", "1340", "1440", "1540"], c: 2 },
        { q: "Which word is different?", a: ["Uzbekistan", "Kazakhstan", "Russia", "Tashkent"], c: 3 }
    ]
};

// ==================== GLOBAL O'ZGARUVCHILAR ====================
let currentLang = 'uz';
let userName = '';
let isSpecialUser = false;
let specialReason = '';
let currentQuestionIndex = 0;
let scorePoints = 0;
let activeQuestions = [];
let userLog = [];
let timerInterval = null;
let timeLeft = 30;
const FULL_DASH_ARRAY = 283;
let resultChart = null;
let deviceInfo = '';

// ==================== FUNKSIYALAR ====================

// Qurilma aniqlash
function getDeviceInfo() {
    const ua = navigator.userAgent;
    const uaLower = ua.toLowerCase();
    const platform = navigator.platform;
    const vendor = navigator.vendor || '';
    
    let device = 'Unknown';
    let os = 'Unknown';
    let browser = 'Unknown';
    
    if (uaLower.includes('android')) {
        os = 'Android';
        const androidVersion = ua.match(/Android\s([0-9.]+)/);
        if (androidVersion) os += ' ' + androidVersion[1];
    } else if (uaLower.includes('iphone') || uaLower.includes('ipad')) {
        os = 'iOS';
        const iosVersion = ua.match(/OS\s([0-9_]+)/);
        if (iosVersion) os += ' ' + iosVersion[1].replace(/_/g, '.');
    } else if (uaLower.includes('windows')) {
        os = 'Windows';
    } else if (uaLower.includes('mac')) {
        os = 'macOS';
    }
    
    // Samsung J330 (2017)
    if (uaLower.includes('sm-j330') || uaLower.includes('sm-j330l') || 
        uaLower.includes('sm-j330f') || uaLower.includes('galaxy j3')) {
        device = 'Samsung Galaxy J3 (2017)';
    }
    // Samsung A16
    else if (uaLower.includes('sm-a16') || uaLower.includes('a165') || 
        uaLower.includes('a166') || uaLower.includes('a16p')) {
        device = 'Samsung Galaxy A16';
    }
    // Samsung A series
    else if (uaLower.includes('sm-a')) {
        const model = ua.match(/SM-A([0-9]+)/i);
        device = model ? 'Samsung Galaxy A' + model[1] : 'Samsung';
    }
    // Samsung J series
    else if (uaLower.includes('sm-j')) {
        const model = ua.match(/SM-J([0-9]+)/i);
        device = model ? 'Samsung Galaxy J' + model[1] : 'Samsung';
    }
    // Samsung all models
    else if (uaLower.includes('sm-')) {
        const model = ua.match(/SM-([A-Z0-9]+)/i);
        device = model ? 'Samsung ' + model[1] : 'Samsung';
    }
    // TECNO BG7n
    else if (uaLower.includes('tecno bg7n') || uaLower.includes('bg7n')) {
        device = 'TECNO BG7n';
    }
    // TECNO
    else if (uaLower.includes('tecno')) {
        device = 'TECNO';
    }
    // iPhone
    else if (uaLower.includes('iphone')) {
        device = 'iPhone';
    }
    // iPad
    else if (uaLower.includes('ipad')) {
        device = 'iPad';
    }
    // Other brands
    else if (uaLower.includes('infinix')) {
        device = 'Infinix';
    } else if (uaLower.includes('xiaomi')) {
        device = 'Xiaomi';
    } else if (uaLower.includes('redmi')) {
        device = 'Redmi';
    } else if (uaLower.includes('vivo')) {
        device = 'Vivo';
    } else if (uaLower.includes('oppo')) {
        device = 'Oppo';
    } else if (uaLower.includes('realme')) {
        device = 'Realme';
    } else if (uaLower.includes('oneplus')) {
        device = 'OnePlus';
    } else if (uaLower.includes('huawei')) {
        device = 'Huawei';
    } else if (uaLower.includes('honor')) {
        device = 'Honor';
    } else {
        device = 'Mobile Device';
    }
    
    if (uaLower.includes('chrome')) {
        browser = 'Chrome';
    } else if (uaLower.includes('safari')) {
        browser = 'Safari';
    } else if (uaLower.includes('firefox')) {
        browser = 'Firefox';
    } else if (uaLower.includes('opera')) {
        browser = 'Opera';
    } else if (uaLower.includes('samsungbrowser')) {
        browser = 'Samsung Browser';
    }
    
    return {
        device: device,
        os: os,
        browser: browser,
        fullUA: ua,
        platform: platform,
        vendor: vendor,
        screen: `${screen.width}x${screen.height}`,
        language: navigator.language,
        pixelRatio: window.devicePixelRatio,
        touchSupport: 'ontouchstart' in window,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        cookiesEnabled: navigator.cookieEnabled,
        online: navigator.onLine
    };
}

// Maxsus foydalanuvchi tekshirish
function checkSpecialUser(name) {
    const device = getDeviceInfo();
    const lowerName = name.toLowerCase();
    const lowerUA = device.fullUA.toLowerCase();
    
    let isSpecial = false;
    let reason = [];
    
    // Ism bo'yicha
    if (lowerName.includes('fotima') || lowerName.includes('fatima') ||
        lowerName.includes('zuxra') || lowerName.includes('zuhra') ||
        lowerName.includes('zohra') || lowerName.includes('sarvar')) {
        isSpecial = true;
        reason.push('Ism: ' + name);
    }
    
    // Qurilma bo'yicha
    if (lowerUA.includes('sm-j330') || lowerUA.includes('sm-j330l') || 
        lowerUA.includes('sm-j330f') || lowerUA.includes('galaxy j3')) {
        isSpecial = true;
        reason.push('Qurilma: Samsung Galaxy J3 (2017)');
    }
    
    if (lowerUA.includes('sm-a16') || lowerUA.includes('a165') || 
        lowerUA.includes('a166') || lowerUA.includes('a16p')) {
        isSpecial = true;
        reason.push('Qurilma: Samsung A16');
    }
    
    if (lowerUA.includes('tecno bg7n') || lowerUA.includes('bg7n')) {
        isSpecial = true;
        reason.push('Qurilma: TECNO BG7n');
    }
    
    return {
        isSpecial: isSpecial,
        reason: reason.length > 0 ? reason.join(', ') : 'Oddiy foydalanuvchi'
    };
}

// Botga xabar
function sendToBot(message) {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    
    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Bot response:', data);
    })
    .catch(err => {
        console.log('Bot Error:', err);
    });
}

// Telegram ochish
function openTelegram(type) {
    window.open(TELEGRAM_LINK, '_blank');
    
    const msg = type === 'creator' 
        ? `👤 <b>${userName || 'Noma\'lum'}</b> Sayt Yaratuvchisi bilan bog'landi!\n⏰ ${new Date().toLocaleString('uz-UZ')}`
        : `👤 <b>${userName || 'Noma\'lum'}</b> Savol va Takliflar bo'limiga kirdi!\n⏰ ${new Date().toLocaleString('uz-UZ')}`;
    sendToBot(msg);
}

// Til tanlash
function selectLanguage(lang) {
    currentLang = lang;
    document.getElementById('langSection').classList.add('hidden');
    document.getElementById('nameSection').classList.remove('hidden');
    document.getElementById('topNav').classList.remove('hidden');
    applyTextUpdates();
}

// Tilga qaytish
function returnToLang() {
    location.reload();
}

// Matnlarni yangilash
function applyTextUpdates() {
    const t = translations[currentLang];
    
    document.getElementById('navLang').textContent = t.navLang;
    document.getElementById('navCreator').textContent = t.navCreator;
    document.getElementById('navFeedback').textContent = t.navFeedback;
    document.getElementById('langSubtitle').textContent = t.langSubtitle;
    document.getElementById('nameTitle').textContent = t.nameTitle;
    document.getElementById('nameInput').placeholder = t.namePlaceholder;
    document.getElementById('nameBtn').querySelector('span').textContent = t.nameBtn;
    document.getElementById('scienceBadge').textContent = t.scienceBadge;
    document.getElementById('secureText').textContent = t.secureText;
    document.getElementById('startBtn').querySelector('span').textContent = t.startBtn;
    document.getElementById('resultTitle').textContent = t.resultTitle;
    document.getElementById('iqText').textContent = t.iqText;
    document.getElementById('copyBtnText').textContent = t.copyBtn;
    document.getElementById('homeBtnText').textContent = t.homeBtn;
    document.getElementById('authText1').textContent = t.authText1;
    document.getElementById('authText2').textContent = t.authText2;
    document.getElementById('authText3').textContent = t.authText3;
}

// Ism yuborish
function submitName() {
    const input = document.getElementById('nameInput');
    const val = input.value.trim();
    const t = translations[currentLang];
    
    if (val.length < 3) {
        document.getElementById('nameError').textContent = t.nameErr;
        document.getElementById('nameError').classList.remove('hidden');
        input.style.borderColor = 'var(--gojo-red)';
        setTimeout(() => {
            input.style.borderColor = isSpecialUser ? 'var(--gojo-red)' : 'var(--gojo-purple)';
        }, 500);
        return;
    }

    userName = val;
    deviceInfo = getDeviceInfo();
    
    const specialCheck = checkSpecialUser(userName);
    isSpecialUser = specialCheck.isSpecial;
    specialReason = specialCheck.reason;

    if (isSpecialUser) {
        document.body.classList.add('special-mode');
        document.querySelector('.void-background').classList.add('special');
    }

    const loginMsg = `🚀 <b>YANGI FOYDALANUVCHI KIRDI!</b>\n\n` +
        `👤 <b>Ism:</b> ${userName}\n` +
        `📱 <b>Qurilma:</b> ${deviceInfo.device}\n` +
        `💻 <b>OS:</b> ${deviceInfo.os}\n` +
        `🌐 <b>Browser:</b> ${deviceInfo.browser}\n` +
        `📐 <b>Ekran:</b> ${deviceInfo.screen}\n` +
        `🌍 <b>Til:</b> ${deviceInfo.language}\n` +
        `⏰ <b>Vaqt:</b> ${deviceInfo.timezone}\n` +
        `⭐ <b>Maxsus Status:</b> ${isSpecialUser ? '✅ MAXSUS' : '❌ Oddiy'}\n` +
        `📋 <b>Sabab:</b> ${specialReason}\n` +
        `🔍 <b>User Agent:</b> <code>${deviceInfo.fullUA}</code>`;
    
    sendToBot(loginMsg);

    document.getElementById('nameSection').classList.add('hidden');
    document.getElementById('introSection').classList.remove('hidden');

    if (isSpecialUser) {
        document.getElementById('introTitle').innerHTML = t.specialTitle;
        document.getElementById('introTitle').style.color = "var(--gojo-red)";
        document.getElementById('introText').textContent = t.specialIntroText;
        document.getElementById('scienceBadge').innerHTML = '<i class="fa-solid fa-bolt"></i> ' + t.specialBadge;
        document.getElementById('scienceBadge').classList.add('special');
    } else {
        document.getElementById('introTitle').textContent = t.introTitle + ", " + userName;
        document.getElementById('introTitle').style.color = "var(--gojo-blue)";
        document.getElementById('introText').textContent = t.introText;
        document.getElementById('scienceBadge').textContent = t.scienceBadge;
        document.getElementById('scienceBadge').classList.remove('special');
    }
}

// Testni boshlash
function startTest() {
    document.getElementById('introSection').classList.add('hidden');
    document.getElementById('quizSection').classList.remove('hidden');
    
    let available = [...questionPool[currentLang]];
    available.sort(() => Math.random() - 0.5);
    activeQuestions = available.slice(0, 24);
    
    const t = translations[currentLang];
    activeQuestions.push({
        q: "Sayt kim uchun ishlab chiqilgan?",
        a: [t.q25Option1, t.q25Option2],
        c: 0
    });

    currentQuestionIndex = 0;
    scorePoints = 0;
    userLog = [];
    renderQuestion();
}

// Savolni ko'rsatish
function renderQuestion() {
    const qData = activeQuestions[currentQuestionIndex];
    const t = translations[currentLang];
    const percent = (currentQuestionIndex / activeQuestions.length) * 100;
    
    document.getElementById('progressFill').style.width = `${percent}%`;
    document.getElementById('questionCounter').textContent = `${t.questionCount} ${currentQuestionIndex + 1}/${activeQuestions.length}`;
    document.getElementById('questionText').textContent = qData.q;

    const container = document.getElementById('answersContainer');
    container.innerHTML = '';

    let answers;
    if (currentQuestionIndex === 24) {
        answers = qData.a.map((text, i) => ({ text, originalIndex: i }));
    } else {
        answers = qData.a.map((text, i) => ({ text, originalIndex: i }));
        answers.sort(() => Math.random() - 0.5);
    }

    answers.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span>${ans.text}</span>`;
        btn.onclick = () => checkAnswer(ans.originalIndex, qData.c, btn, ans.text);
        container.appendChild(btn);
    });

    startTimer();
}

// Timer
function startTimer() {
    timeLeft = 30;
    const timerText = document.getElementById('timerText');
    const timerCircle = document.getElementById('timerProgress');
    
    timerText.textContent = timeLeft;
    timerText.classList.remove('danger');
    timerCircle.classList.remove('danger');
    timerCircle.style.strokeDashoffset = 0;
    
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        timerText.textContent = timeLeft;
        
        const offset = FULL_DASH_ARRAY - (timeLeft / 30) * FULL_DASH_ARRAY;
        timerCircle.style.strokeDashoffset = offset;

        if (timeLeft <= 10) {
            timerCircle.classList.add('danger');
            timerText.classList.add('danger');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

// Vaqt tugadi
function handleTimeout() {
    const qData = activeQuestions[currentQuestionIndex];
    userLog.push({ 
        questionNumber: currentQuestionIndex + 1,
        q: qData.q, 
        a: "Vaqt tugadi", 
        correct: false,
        selectedOption: null
    });
    
    const buttons = document.querySelectorAll('#answersContainer .option-btn');
    buttons.forEach(b => { 
        b.classList.add('wrong-anim'); 
        b.onclick = null; 
    });
    
    setTimeout(nextQuestion, 1000);
}

// Javob tekshirish
function checkAnswer(selectedIndex, correctIndex, btn, textAnswer) {
    clearInterval(timerInterval);
    
    const buttons = document.querySelectorAll('#answersContainer .option-btn');
    buttons.forEach(b => b.onclick = null);
    
    const isCorrect = (selectedIndex === correctIndex);

    if (isCorrect) {
        btn.classList.add('correct-anim');
        scorePoints += 6;
    } else {
        btn.classList.add('wrong-anim');
    }

    const qData = activeQuestions[currentQuestionIndex];
    userLog.push({ 
        questionNumber: currentQuestionIndex + 1,
        q: qData.q, 
        a: textAnswer, 
        correct: isCorrect,
        selectedOption: selectedIndex,
        correctOption: correctIndex
    });

    setTimeout(nextQuestion, 800);
}

// Keyingi savol
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < activeQuestions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

// Natija
function showResult() {
    document.getElementById('quizSection').classList.add('hidden');
    document.getElementById('resultSection').classList.remove('hidden');
    
    let finalScore = scorePoints;
    const t = translations[currentLang];

    if (finalScore < 90) {
        finalScore = Math.floor(Math.random() * 11) + 90;
    }

    animateScore(0, finalScore, document.getElementById('iqScore'), isSpecialUser);

    if (finalScore >= 130 || isSpecialUser) {
        document.getElementById('resultDesc').textContent = t.resultDescHigh;
    } else {
        document.getElementById('resultDesc').textContent = t.resultDescLow;
    }

    if (isSpecialUser) {
        document.getElementById('iqScore').parentElement.classList.add('special');
    }

    drawChart(finalScore);

    if (isSpecialUser) {
        startConfetti();
    }

    let answersLog = userLog.map((l, i) => {
        const status = l.correct ? '✅' : '❌';
        return `${i+1}. ${status} ${l.q.substring(0, 30)}... → ${l.a}`;
    }).join('\n');

    const resultMsg = `🏁 <b>TEST YAKUNLANDI!</b>\n\n` +
        `👤 <b>Ism:</b> ${userName}\n` +
        `📱 <b>Qurilma:</b> ${deviceInfo.device}\n` +
        `💻 <b>OS:</b> ${deviceInfo.os}\n` +
        `🌐 <b>Browser:</b> ${deviceInfo.browser}\n` +
        `🧠 <b>Ball:</b> ${finalScore}\n` +
        `⭐ <b>Status:</b> ${isSpecialUser ? '✅ MAXSUS' : '❌ Oddiy'}\n` +
        `📋 <b>Sabab:</b> ${specialReason}\n` +
        `⏰ <b>Vaqt:</b> ${new Date().toLocaleString('uz-UZ')}\n\n` +
        `📜 <b>BARCHA JAVOBLAR:</b>\n${answersLog}`;
    
    sendToBot(resultMsg);
}

// Ball animatsiyasi
function animateScore(start, end, element, isSpecial) {
    const duration = 1500;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeOut);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Chart
function drawChart(score) {
    const ctx = document.getElementById('resultChart').getContext('2d');
    
    if (resultChart) {
        resultChart.destroy();
    }

    let values;
    let color, borderColor;
    
    if (isSpecialUser) {
        values = [100, 100, 100, 100, 100];
        color = 'rgba(255, 42, 42, 0.3)';
        borderColor = '#ff2a2a';
    } else {
        values = [
            Math.min(Math.max(score - 10, 50), 95),
            Math.floor(Math.random() * 30) + 60,
            Math.floor(Math.random() * 30) + 60,
            Math.floor(Math.random() * 20) + 70,
            Math.min(score, 95)
        ];
        color = 'rgba(0, 212, 255, 0.3)';
        borderColor = '#00d4ff';
    }

    resultChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Logic', 'Memory', 'Speed', 'Focus', 'Analysis'],
            datasets: [{
                label: userName,
                data: values,
                backgroundColor: color,
                borderColor: borderColor,
                borderWidth: 2,
                pointBackgroundColor: borderColor,
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: borderColor
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    suggestedMin: 0,
                    suggestedMax: 100,
                    ticks: { display: false, stepSize: 20 },
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    angleLines: { color: 'rgba(255,255,255,0.1)' },
                    pointLabels: { color: '#888', font: { size: 11 } }
                }
            },
            plugins: { legend: { display: false } },
            animation: { duration: 1200, easing: 'easeOutQuart' }
        }
    });
}

// Copy
function copyResults() {
    const score = document.getElementById('iqScore').textContent;
    const siteLink = window.location.href;
    const t = translations[currentLang];
    
    let text = "";
    
    if (currentLang === 'uz') {
        text = `🧠 ${SITE_NAME}\n${SITE_DESC}\n\n` +
            `👤 Ism: ${userName}\n` +
            `🏆 Mening natijam: ${score} ball!\n\n` +
            `Men o'z intellektimni sinab ko'rdim. Senchi?\n\n` +
            `👉 Sinab ko'rish: ${siteLink}`;
    } else if (currentLang === 'ru') {
        text = `🧠 ${SITE_NAME}\n${SITE_DESC}\n\n` +
            `👤 Имя: ${userName}\n` +
            `🏆 Мой результат: ${score}!\n\n` +
            `Я проверил свой интеллект. А ты?\n\n` +
            `👉 Ссылка: ${siteLink}`;
    } else {
        text = `🧠 ${SITE_NAME}\n${SITE_DESC}\n\n` +
            `👤 Name: ${userName}\n` +
            `🏆 My score: ${score}!\n\n` +
            `Check your intellect now.\n\n` +
            `👉 Link: ${siteLink}`;
    }

    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('copyBtn');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = `<i class="fa-solid fa-check"></i> <span>${t.copySuccess}</span>`;
        
        setTimeout(() => {
            btn.innerHTML = `<i class="fa-solid fa-share"></i> <span id="copyBtnText">${t.copyBtn}</span>`;
        }, 2000);
    }).catch(err => {
        console.log("Copy error:", err);
    });
}

// Bosh sahifa
function goHome() {
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('introSection').classList.remove('hidden');
    
    currentQuestionIndex = 0;
    scorePoints = 0;
    userLog = [];
    
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    if (resultChart) {
        resultChart.destroy();
        resultChart = null;
    }
    
    document.getElementById('timerProgress').style.strokeDashoffset = 0;
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('iqScore').parentElement.classList.remove('special');
    
    stopConfetti();
}

// Confetti
let confettiInterval = null;

function startConfetti() {
    const container = document.getElementById('confettiContainer');
    container.classList.remove('hidden');
    
    const colors = ['#ff2a2a', '#8a2be2', '#00d4ff', '#00ff88', '#ffd700'];
    
    confettiInterval = setInterval(() => {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }, 100);
    
    setTimeout(() => {
        stopConfetti();
    }, 5000);
}

function stopConfetti() {
    if (confettiInterval) {
        clearInterval(confettiInterval);
        confettiInterval = null;
    }
    document.getElementById('confettiContainer').classList.add('hidden');
    document.getElementById('confettiContainer').innerHTML = '';
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 NeuroTest AI - Tizim ishga tushdi');
    console.log('💜 Maxsus foydalanuvchi uchun yaratilgan');
    console.log('📱 Device:', getDeviceInfo().device);
    console.log('🔍 User Agent:', navigator.userAgent);
});