
// ==========================================
// BESTIE.OS ♡
// ==========================================

let language = localStorage.getItem("bestie-language") || "de";

let dueDate = localStorage.getItem("bestie-due") || "";
let birthDate = localStorage.getItem("bestie-birth") || "";

let messages = {};
let ready = false;
let mood = null;
let lastVerse = null;

const messageElement = document.getElementById("message");
const greetingElement = document.getElementById("greeting");
const settings = document.getElementById("settings");


// ==========================================
// TRANSLATIONS
// ==========================================

const translations = {

    de: {
        subtitle: "Eine kleine Nachricht von mir – nur für dich.",
        next: "♡ Noch eine Nachricht für dich ♡",
        settings: "Einstellungen",
        info: "Hier kannst du besondere Daten eintragen und jederzeit ändern.",
        due: "Errechneter Geburtstermin",
        birth: "Tatsächlicher Geburtstag deines Sohnes",
        privacy: "Deine Angaben bleiben auf diesem Gerät gespeichert.",
        save: "Speichern ♡",
        error: "Konnte die Nachrichten nicht laden. Versuch es bitte erneut.",
        invalidBirth: "Das tatsächliche Geburtsdatum darf nicht in der Zukunft liegen.",
        moodTitle: "Wie fühlst du dich heute?",
        quranTitle: "WORTE AUS DEM KORAN",
        signature: "Für dein Herz, von meinem Herzen. ♡",
        meaning: "Deutsche Bedeutung"
    },

    en: {
        subtitle: "A little message from me – just for you.",
        next: "♡ Another message for you",
        settings: "Settings",
        info: "Add your special dates here and change them whenever you like.",
        due: "Estimated due date",
        birth: "Your son's actual birthday",
        privacy: "Your information stays on this device.",
        save: "Save ♡",
        error: "Could not load your messages. Please try again.",
        invalidBirth: "The actual birthday cannot be in the future.",
        moodTitle: "How are you feeling today?",
        quranTitle: "WORDS FROM THE QURAN",
        signature: "For your heart, from mine. ♡",
        meaning: "English meaning"
    }

};


// ==========================================
// HELPER FUNCTIONS
// ==========================================

function randomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
}


function localDate(date = new Date()) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Replace unwanted nicknames in existing messages

function personalizeMessage(text) {

    if (!text) return "";

    if (language === "de") {

        return text
            .replace(/\bdeine Bestie\b/gi, "deine Lieblingsfreundin")
            .replace(/\bmeine Bestie\b/gi, "mein Herz")
            .replace(/\bBestie\b/gi, "Herzii");

    }

    return text
        .replace(/\byour bestie\b/gi, "your favorite girl")
        .replace(/\bmy bestie\b/gi, "my love")
        .replace(/\bBestie\b/gi, "Sweetheart");
}


// ==========================================
// PERSONAL GREETING
// ==========================================

function updateGreeting() {

    const hour = new Date().getHours();

    const nicknames = language === "de"
        ? [
            "mein Herz",
            "Herzii",
            "meine Liebe",
            "meine Schöne",
            "Mamacita",
            "Beauty",
            "Gorgeous",
            "Schönheit"
        ]
        : [
            "My Love",
            "Sweetheart",
            "Herzii",
            "Mamacita",
            "Beauty",
            "Gorgeous",
            "Beautiful"
        ];

    if (birthDate) {
        nicknames.push("Mommy");
    }

    const nickname = randomItem(nicknames);

    let greeting;

    if (hour < 5) {

        greeting = language === "de"
            ? "Noch wach"
            : "Still awake";

    } else if (hour < 12) {

        greeting = language === "de"
            ? "Guten Morgen"
            : "Good morning";

    } else if (hour < 18) {

        greeting = "Hey";

    } else if (hour < 22) {

        greeting = language === "de"
            ? "Guten Abend"
            : "Good evening";

    } else {

        greeting = language === "de"
            ? "Gute Nacht"
            : "Good night";

    }

    greetingElement.textContent =
        `${greeting}, ${nickname}! ♡`;
}


// ==========================================
// ISLAMIC CALENDAR
// ==========================================

function getIslamicDate(date) {

    try {

        const formatter = new Intl.DateTimeFormat(
            "en-US-u-ca-islamic-umalqura",
            {
                day: "numeric",
                month: "numeric",
                year: "numeric",
                numberingSystem: "latn"
            }
        );

        const parts = formatter.formatToParts(date);

        return {
            day: Number(
                parts.find(p => p.type === "day").value
            ),

            month: Number(
                parts.find(p => p.type === "month").value
            )
        };

    } catch (error) {

        return null;

    }
}


// ==========================================
// SPECIAL OCCASIONS
// ==========================================

function getSpecialCategories() {

    const now = new Date();
    const today = localDate(now);
    const day = now.getDate();
    const month = now.getMonth() + 1;

    const categories = [];

    // Her birthday: January 8

    if (month === 1 && day === 8) {
        categories.push("birthday");
    }

    // Wedding anniversary: June 13

    if (month === 6 && day === 13) {
        categories.push("anniversary");
    }

    // International Women's Day

    if (month === 3 && day === 8) {
        categories.push("womensday");
    }

    // Estimated due date

    if (!birthDate && dueDate === today) {
        categories.push("duedate");
    }

    // Actual birth and future birthdays

    if (birthDate) {

        const birthMonthDay = birthDate.slice(5);
        const currentMonthDay = today.slice(5);

        if (birthDate === today) {

            categories.push("birth");

        } else if (
            birthDate < today &&
            birthMonthDay === currentMonthDay
        ) {

            categories.push("sonbirthday");

        }
    }

    // Islamic occasions

    const islamic = getIslamicDate(now);

    if (islamic) {

        // Ramadan

        if (islamic.month === 9) {

            if (islamic.day === 1) {

                categories.push("ramadanstart");

            } else {

                categories.push("ramadan");

            }
        }

        // Eid al-Fitr

        if (
            islamic.month === 10 &&
            islamic.day <= 3
        ) {

            categories.push("ramazanbayram");

        }

        // Eid al-Adha

        if (
            islamic.month === 12 &&
            islamic.day >= 10 &&
            islamic.day <= 13
        ) {

            categories.push("kurbanbayram");

        }
    }

    return categories;
}


// ==========================================
// REGULAR MESSAGES
// ==========================================

function getRegularCategories() {

    const hour = new Date().getHours();

    const categories = [
        "friendship",
        "feminine",
        "motivation",
        "positive",
        "funny"
    ];

    if (hour >= 5 && hour < 12) {

        categories.push("morning", "morning");

    }

    if (hour >= 12 && hour < 18) {

        categories.push("daytime");

    }

    if (hour >= 18 || hour < 5) {

        categories.push("evening", "evening");

    }

    if (
        dueDate &&
        !birthDate &&
        Math.random() < 0.05
    ) {

        categories.push("pregnancy");

    }

    if (
        birthDate &&
        Math.random() < 0.05
    ) {

        categories.push("mommy");

    }

    return categories;
}


// ==========================================
// AVOID MESSAGE REPETITIONS
// ==========================================

function getUniqueMessage(category) {

    const pool = messages[language]?.[category] || [];

    if (!pool.length) {
        return null;
    }

    const key = `bestie-used-${language}-${category}`;

    let used;

    try {

        used = JSON.parse(
            localStorage.getItem(key) || "[]"
        );

        if (!Array.isArray(used)) {
            used = [];
        }

    } catch {

        used = [];

    }

    let available = pool
        .map((_, index) => index)
        .filter(index => !used.includes(index));

    if (!available.length) {

        const lastIndex = used[used.length - 1];

        used = [];

        available = pool
            .map((_, index) => index)
            .filter(index => index !== lastIndex);

        if (!available.length) {
            available = [0];
        }
    }

    const selected = randomItem(available);

    used.push(selected);

    localStorage.setItem(
        key,
        JSON.stringify(used)
    );

    return personalizeMessage(pool[selected]);
}


// ==========================================
// MOOD SELECTOR
// ==========================================

const moodLabels = {

    de: [
        "Fantastisch",
        "Gut",
        "Okay",
        "Traurig",
        "Gestresst"
    ],

    en: [
        "Amazing",
        "Good",
        "Okay",
        "Sad",
        "Stressed"
    ]

};

const moodKeys = [
    "happy",
    "good",
    "neutral",
    "sad",
    "stressed"
];


// ==========================================
// PERSONAL COMFORT MESSAGES
// ==========================================

const comfort = {

    de: {

        sad: [

            "Mein Herz, ich würde dich gerade so gerne ganz fest in den Arm nehmen. Ich denke an dich. ♡",

            "Möge Allah deinem Herzen Frieden schenken und dir wieder schöne Momente bescheren, meine Liebe.",

            "Herzii, ich wünsche dir, dass dein Herz heute ein bisschen leichter wird.",

            "Wenn ich könnte, würde ich dir gerade eine riesige Umarmung durch dieses Handy schicken.",

            "Meine Schöne, ich wünsche dir ganz viel Wärme, Geborgenheit und Frieden im Herzen.",

            "Ich schicke dir heute besonders viel Liebe. Du bist mir unglaublich wichtig.",

            "Mein Herz, möge Allah deine Sorgen lindern und deine Gebete erhören.",

            "Ich würde dir gerade gerne einen Tee machen, dich umarmen und einfach bei dir sein.",

            "Heute schicke ich dir ein bisschen mehr Liebe als sonst, Herzii. ♡",

            "Möge Allah dir schöne Tage schenken und dein Herz mit Freude erfüllen.",

            "Meine Liebe, du musst mir nichts erklären, damit ich gerne für dich da bin.",

            "Ein kleiner digitaler Kuss auf deine Stirn, direkt von mir zu dir.",

            "Ich hoffe, dass heute noch etwas passiert, das dir ein ehrliches Lächeln schenkt.",

            "Mein Herz, ich wünsche dir Menschen um dich herum, bei denen du dich geborgen fühlst.",

            "Ich denke an dich und wünsche dir von ganzem Herzen, dass es dir bald besser geht."

        ],

        stressed: [

            "Mein Herz, ich wünsche dir heute einen ruhigen Moment, der ganz allein dir gehört.",

            "Möge Allah dir deine Angelegenheiten erleichtern und deinem Herzen Ruhe schenken.",

            "Herzii, ich schicke dir eine große Umarmung und ganz viel Liebe.",

            "Mamacita, ich wünsche dir heute weniger Termine, weniger Chaos und mehr schöne Momente.",

            "Ich hoffe, du findest heute Zeit für einen leckeren Kaffee und einen Moment ganz für dich.",

            "Meine Schöne, möge dein Abend friedlicher werden als dein bisheriger Tag.",

            "Möge Allah dir Geduld, Kraft und Leichtigkeit schenken.",

            "Mein Herz, ich wünsche dir einen Abend ohne Verpflichtungen und mit ganz viel Ruhe.",

            "Sending you love, kisses and peaceful vibes, Herzii.",

            "Ich hoffe, dass sich heute alles ein bisschen einfacher gestaltet, als du es erwartet hast.",

            "Möge Allah dir Türen öffnen und deine Angelegenheiten zum Guten wenden.",

            "Meine Liebe, ich wünsche dir heute einen Moment, in dem einfach alles still sein darf.",

            "Wenn ich könnte, würde ich dir heute deinen Lieblingsdrink bringen und dir etwas Arbeit abnehmen.",

            "Ich wünsche dir einen gemütlichen Abend, schöne Gedanken und erholsamen Schlaf.",

            "Ganz viel Liebe für dich, Mamacita. Möge dein Herz heute zur Ruhe kommen."

        ]

    },

    en: {

        sad: [

            "My love, I wish I could hold you close right now. Thinking of you. ♡",

            "May Allah bring peace to your heart and beautiful moments into your life.",

            "Herzii, I hope your heart feels a little lighter today.",

            "If I could, I would send you the biggest hug through this screen.",

            "Beautiful, wishing you warmth, comfort and peace in your heart.",

            "Sending you extra love today. You mean so much to me.",

            "My love, may Allah ease your worries and answer your prayers.",

            "I wish I could make you some tea, hug you and simply sit beside you.",

            "A little extra love from my heart to yours today, Herzii. ♡",

            "May Allah bless you with beautiful days and fill your heart with joy.",

            "Sweetheart, you never have to explain yourself for me to care about you.",

            "A little digital kiss on your forehead, straight from me to you.",

            "I hope something happens today that brings a genuine smile to your face.",

            "My love, I hope you are surrounded by people who make you feel safe and loved.",

            "Thinking of you and wishing with all my heart that brighter moments find you soon."

        ],

        stressed: [

            "My love, I hope you find a peaceful moment today that belongs entirely to you.",

            "May Allah ease your affairs and bring tranquility to your heart.",

            "Herzii, sending you a big hug and so much love.",

            "Mamacita, wishing you fewer appointments, less chaos and more beautiful moments.",

            "I hope you find time for a delicious coffee and a quiet moment for yourself.",

            "Beautiful, may your evening be more peaceful than your day has been.",

            "May Allah grant you patience, strength and ease.",

            "My love, wishing you an evening without obligations and filled with peace.",

            "Sending you love, kisses and peaceful vibes, Herzii.",

            "I hope everything turns out a little easier than you expected today.",

            "May Allah open doors for you and guide your affairs toward goodness.",

            "Sweetheart, wishing you a moment where everything can simply be quiet.",

            "If I could, I would bring you your favorite drink and take something off your to-do list.",

            "Wishing you a cozy evening, beautiful thoughts and restful sleep.",

            "So much love for you, Mamacita. May your heart find peace today."

        ]

    }

};


// ==========================================
// QURAN VERSES
// Arabic excerpts and their meanings
// ==========================================

const verses = [

    {
        surah: "Ash-Sharh",
        ref: "94:6",
        ar: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        de: "Gewiss, mit der Erschwernis kommt Erleichterung.",
        en: "Indeed, with hardship comes ease."
    },

    {
        surah: "Ar-Ra'd",
        ref: "13:28",
        ar: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        de: "Wahrlich, im Gedenken Allahs finden die Herzen Ruhe.",
        en: "Surely, in the remembrance of Allah do hearts find peace."
    },

    {
        surah: "Al-Baqarah",
        ref: "2:153",
        ar: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        de: "Gewiss, Allah ist mit den Geduldigen.",
        en: "Indeed, Allah is with those who are patient."
    },

    {
        surah: "At-Talaq",
        ref: "65:3",
        ar: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
        de: "Wer auf Allah vertraut, dem ist Er genug.",
        en: "Whoever puts their trust in Allah, He is sufficient for them."
    },

    {
        surah: "Az-Zumar",
        ref: "39:53",
        ar: "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
        de: "Verzweifelt nicht an Allahs Barmherzigkeit.",
        en: "Do not despair of the mercy of Allah."
    },

    {
        surah: "Al-Baqarah",
        ref: "2:286",
        ar: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        de: "Allah belastet keine Seele über ihr Vermögen hinaus.",
        en: "Allah does not burden a soul beyond its capacity."
    },

    {
        surah: "Ad-Duha",
        ref: "93:3",
        ar: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ",
        de: "Dein Herr hat dich weder verlassen noch verabscheut.",
        en: "Your Lord has neither forsaken you nor detested you."
    },

    {
        surah: "Ad-Duha",
        ref: "93:5",
        ar: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
        de: "Dein Herr wird dir gewiss geben, sodass du zufrieden sein wirst.",
        en: "Your Lord will surely give to you, and you will be satisfied."
    },

    {
        surah: "Al-Baqarah",
        ref: "2:186",
        ar: "فَإِنِّي قَرِيبٌ",
        de: "Gewiss, Ich bin nahe.",
        en: "Indeed, I am near."
    },

    {
        surah: "Ghafir",
        ref: "40:60",
        ar: "ادْعُونِي أَسْتَجِبْ لَكُمْ",
        de: "Ruft Mich an, so erhöre Ich euch.",
        en: "Call upon Me, and I will respond to you."
    },

    {
        surah: "Ta-Ha",
        ref: "20:46",
        ar: "لَا تَخَافَا إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ",
        de: "Fürchtet euch beide nicht. Ich bin mit euch, Ich höre und sehe.",
        en: "Do not fear, both of you. I am with you, hearing and seeing."
    },

    {
        surah: "Ash-Shu'ara",
        ref: "26:62",
        ar: "إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ",
        de: "Gewiss, mein Herr ist mit mir. Er wird mich rechtleiten.",
        en: "Indeed, my Lord is with me. He will guide me."
    },

    {
        surah: "Al-Anbiya",
        ref: "21:83",
        ar: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
        de: "Mich hat Leid getroffen, und Du bist der Barmherzigste der Barmherzigen.",
        en: "Adversity has touched me, and You are the Most Merciful of those who show mercy."
    },

    {
        surah: "Al-A'raf",
        ref: "7:156",
        ar: "وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ",
        de: "Meine Barmherzigkeit umfasst alle Dinge.",
        en: "My mercy encompasses all things."
    },

    {
        surah: "Al-Baqarah",
        ref: "2:152",
        ar: "فَاذْكُرُونِي أَذْكُرْكُمْ",
        de: "Gedenkt Meiner, so gedenke Ich eurer.",
        en: "Remember Me, and I will remember you."
    },

    {
        surah: "At-Talaq",
        ref: "65:7",
        ar: "سَيَجْعَلُ اللَّهُ بَعْدَ عُسْرٍ يُسْرًا",
        de: "Allah wird nach einer Erschwernis Erleichterung schaffen.",
        en: "Allah will bring about ease after hardship."
    },

    {
        surah: "Al-Ankabut",
        ref: "29:69",
        ar: "وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ",
        de: "Gewiss, Allah ist mit denen, die Gutes tun.",
        en: "Indeed, Allah is with those who do good."
    },

    {
        surah: "Yusuf",
        ref: "12:86",
        ar: "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ",
        de: "Ich klage meinen Kummer und meine Trauer allein Allah.",
        en: "I complain of my suffering and my grief only to Allah."
    },

    {
        surah: "Al-Imran",
        ref: "3:173",
        ar: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        de: "Allah genügt uns, und Er ist der beste Sachwalter.",
        en: "Allah is sufficient for us, and He is the best Disposer of affairs."
    },

    {
        surah: "Al-Hadid",
        ref: "57:4",
        ar: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ",
        de: "Und Er ist mit euch, wo immer ihr seid.",
        en: "And He is with you wherever you are."
    }

];


// ==========================================
// CREATE ELEGANT QURAN CARD
// ==========================================

function prepareQuranCard() {

    const card = document.getElementById("quran-card");

    card.innerHTML = `

        <div class="quran-symbol">☾</div>

        <div id="quran-title"></div>

        <p id="quran-arabic"
           lang="ar"
           dir="rtl"></p>

        <div class="quran-divider">
            ─── ✧ ───
        </div>

        <small id="quran-meaning-label"></small>

        <p id="quran-verse"></p>

        <small id="quran-reference"></small>

        <div id="quran-signature"></div>

    `;

    const style = document.createElement("style");

    style.textContent = `

        #quran-title {
            color: #c6a48c;
            font-size: 10px;
            letter-spacing: 3px;
            margin-bottom: 20px;
        }

        #quran-arabic {
            font-family: "Noto Naskh Arabic",
                         "Amiri",
                         "Traditional Arabic",
                         serif;
            font-size: 32px;
            line-height: 2.2;
            color: #efd5bd;
            margin: 20px 0;
            direction: rtl;
        }

        .quran-divider {
            color: #b99578;
            margin: 20px 0;
            letter-spacing: 5px;
        }

        #quran-meaning-label {
            color: #c6a48c;
            font-size: 10px;
            letter-spacing: 1px;
        }

        #quran-verse {
            font-size: 19px;
            line-height: 1.8;
            font-style: italic;
            color: #efd5bd;
            margin: 15px 0 20px;
        }

        #quran-reference {
            display: block;
            color: #c6a48c;
            font-size: 12px;
            letter-spacing: 1px;
            line-height: 1.8;
        }

        #quran-signature {
            border-top: 1px solid #d6b49b25;
            margin-top: 25px;
            padding-top: 20px;
            font-size: 13px;
            font-style: italic;
            color: #cfa8b4;
            line-height: 1.8;
        }

        #quran-card {
            padding: 28px 18px;
            border: 1px solid #d6b49b35;
            border-radius: 20px;
            background: #d6b49b05;
            margin-top: 30px;
            text-align: center;
        }

        #quran-card[hidden] {
            display: none !important;
        }

        .language-switch {
            display: flex;
            gap: 6px;
            padding: 5px;
            border: 1px solid #d6b49b30;
            border-radius: 30px;
            background: #ffffff05;
        }

        .lang-btn {
            appearance: none;
            background: transparent;
            border: 1px solid transparent;
            border-radius: 25px;
            color: #d9bfae;
            padding: 9px 18px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 1px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .lang-btn.active {
            background: #71394c;
            border-color: #b98596;
            color: #fff0df;
        }

        .lang-btn:hover {
            background: #71394c80;
        }

        #next-message {
            appearance: none;
            display: block;
            width: 100%;
            margin-top: 30px;
            padding: 17px 20px;
            border: 1px solid #b98596;
            border-radius: 16px;
            background: linear-gradient(
                135deg,
                #71394c,
                #482333
            );
            color: #f5dfce;
            font-family: inherit;
            font-size: 15px;
            font-weight: 500;
            letter-spacing: 0.5px;
            cursor: pointer;
            box-shadow: 0 5px 25px #71394c30;
            transition: all 0.3s ease;
        }

        #next-message:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 30px #b9859640;
        }

        #next-message:active {
            transform: scale(0.98);
        }

        .mood.active {
            background: #71394c60;
            border-color: #b98596;
            box-shadow: 0 0 15px #ce879830;
        }

        #save-settings {
            background: #71394c;
            color: #f5dfce;
            border: 1px solid #b98596;
            border-radius: 12px;
            padding: 12px 20px;
            cursor: pointer;
        }

    `;

    document.head.appendChild(style);
}


// ==========================================
// SELECT QURAN VERSE WITHOUT REPETITIONS
// ==========================================

function getUniqueVerse() {

    const key = "bestie-used-quran";

    let used;

    try {

        used = JSON.parse(
            localStorage.getItem(key) || "[]"
        );

        if (!Array.isArray(used)) {
            used = [];
        }

    } catch {

        used = [];

    }

    let available = verses.filter(
        verse => !used.includes(verse.ref)
    );

    if (!available.length) {

        used = [];

        available = verses.filter(
            verse => verse.ref !== lastVerse
        );

    }

    const selected = randomItem(available);

    used.push(selected.ref);

    lastVerse = selected.ref;

    localStorage.setItem(
        key,
        JSON.stringify(used)
    );

    return selected;
}


// ==========================================
// DISPLAY QURAN VERSE
// ==========================================

function showQuran() {

    const verse = getUniqueVerse();

    const t = translations[language];

    document.getElementById("quran-title").textContent =
        t.quranTitle;

    document.getElementById("quran-arabic").textContent =
        verse.ar;

    document.getElementById("quran-meaning-label").textContent =
        t.meaning;

    document.getElementById("quran-verse").textContent =
        `„${verse[language]}“`;

    document.getElementById("quran-reference").textContent =
        language === "de"
            ? `— Koran · Sure ${verse.surah} (${verse.ref})`
            : `— Quran · Surah ${verse.surah} (${verse.ref})`;

    document.getElementById("quran-signature").textContent =
        t.signature;

    document.getElementById("quran-card").hidden =
        false;
}


// ==========================================
// UPDATE MOOD INTERFACE
// ==========================================

function updateMoodUI() {

    document.getElementById("mood-title").textContent =
        translations[language].moodTitle;

    document.querySelectorAll(".mood").forEach(button => {

        const selected = button.dataset.mood === mood;

        button.classList.toggle(
            "active",
            selected
        );

        button.setAttribute(
            "aria-pressed",
            String(selected)
        );

        button.querySelector("small").textContent =
            moodLabels[language][
                moodKeys.indexOf(button.dataset.mood)
            ];

    });
}


// Mood button events

document.querySelectorAll(".mood").forEach(button => {

    button.addEventListener("click", () => {

        mood = mood === button.dataset.mood
            ? null
            : button.dataset.mood;

        updateMoodUI();

        showMessage();

    });

});


// ==========================================
// DISPLAY MESSAGES
// ==========================================

function showMessage(preferSpecial = false) {

    document.getElementById("quran-card").hidden =
        true;

    // Sad or stressed

    if (
        mood === "sad" ||
        mood === "stressed"
    ) {

        const databaseCategory = `mood_${mood}`;

        const databaseMessage = ready
            ? getUniqueMessage(databaseCategory)
            : null;

        const pool = comfort[language][mood];

        const available = pool.filter(
            text => text !== messageElement.textContent
        );

        messageElement.textContent =
            databaseMessage ||
            randomItem(available);

        showQuran();

        return;
    }

    if (!ready) return;

    const special = getSpecialCategories();
    const regular = getRegularCategories();

    let categories = regular;

    // Special occasions

    if (special.length) {

        if (preferSpecial) {

            categories = special;

        } else {

            categories = [...regular, ...special];

        }
    }

    // Mood-based categories

    if (mood) {

        categories = {

            happy: [
                "mood_happy",
                "feminine",
                "funny",
                "friendship"
            ],

            good: [
                "mood_good",
                "positive",
                "friendship",
                "feminine"
            ],

            neutral: [
                "mood_neutral",
                "positive",
                "friendship",
                "motivation"
            ]

        }[mood] || categories;

    }

    const validCategories = categories.filter(
        category => messages[language]?.[category]?.length
    );

    const category = validCategories.length
        ? randomItem(validCategories)
        : "friendship";

    const text = getUniqueMessage(category);

    messageElement.textContent =
        text ||
        (
            language === "de"
                ? "Ganz viel Liebe für dich, mein Herz! ♡"
                : "Sending you lots of love, Sweetheart! ♡"
        );
}


// ==========================================
// LANGUAGE SETTINGS
// ==========================================

function updateLanguage() {

    const t = translations[language];

    document.documentElement.lang = language;

    document.getElementById("subtitle").textContent =
        t.subtitle;

    document.getElementById("next-message").textContent =
        t.next;

    document.getElementById("settings-title").textContent =
        t.settings;

    document.getElementById("settings-info").textContent =
        t.info;

    document.getElementById("due-date-label").textContent =
        t.due;

    document.getElementById("birth-date-label").textContent =
        t.birth;

    document.getElementById("privacy").textContent =
        t.privacy;

    document.getElementById("save-settings").textContent =
        t.save;

    document.querySelectorAll(".lang-btn").forEach(button => {

        const active = button.dataset.lang === language;

        button.classList.toggle(
            "active",
            active
        );

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

    updateGreeting();

    updateMoodUI();
}


// Language buttons

document.querySelectorAll(".lang-btn").forEach(button => {

    button.addEventListener("click", () => {

        language = button.dataset.lang;

        localStorage.setItem(
            "bestie-language",
            language
        );

        updateLanguage();

        showMessage(true);

    });

});


// ==========================================
// PERSONAL SETTINGS
// ==========================================

document.getElementById("settings-button")
    .addEventListener("click", () => {

        document.getElementById("due-date").value =
            dueDate;

        document.getElementById("birth-date").value =
            birthDate;

        document.getElementById("birth-date").max =
            localDate();

        settings.showModal();

    });


// Close settings

document.getElementById("close-settings")
    .addEventListener("click", () => {

        settings.close();

    });


// Save settings

document.getElementById("save-settings")
    .addEventListener("click", () => {

        const newDueDate =
            document.getElementById("due-date").value;

        const newBirthDate =
            document.getElementById("birth-date").value;

        if (
            newBirthDate &&
            newBirthDate > localDate()
        ) {

            alert(
                translations[language].invalidBirth
            );

            return;
        }

        dueDate = newDueDate;
        birthDate = newBirthDate;

        localStorage.setItem(
            "bestie-due",
            dueDate
        );

        localStorage.setItem(
            "bestie-birth",
            birthDate
        );

        settings.close();

        updateGreeting();

        // Congratulate her on a recent birth

        if (birthDate) {

            const daysSinceBirth = (

                Date.parse(
                    localDate() + "T00:00:00Z"
                ) -

                Date.parse(
                    birthDate + "T00:00:00Z"
                )

            ) / 86400000;

            const congratulated =
                localStorage.getItem(
                    "bestie-congratulated"
                );

            if (
                daysSinceBirth >= 0 &&
                daysSinceBirth <= 30 &&
                congratulated !== birthDate &&
                ready
            ) {

                const birthMessage =
                    getUniqueMessage("birth");

                if (birthMessage) {

                    document.getElementById(
                        "quran-card"
                    ).hidden = true;

                    mood = null;

                    updateMoodUI();

                    messageElement.textContent =
                        birthMessage;

                    localStorage.setItem(
                        "bestie-congratulated",
                        birthDate
                    );

                    return;
                }
            }
        }

        showMessage(true);

    });


// ==========================================
// NEXT MESSAGE BUTTON
// ==========================================

document.getElementById("next-message")
    .addEventListener("click", () => {

        showMessage();

    });


// ==========================================
// INITIALIZE BESTIE.OS
// ==========================================

async function initialize() {

    if (!translations[language]) {

        language = "de";

    }

    // Create Quran card and additional styling

    prepareQuranCard();

    // Update interface

    updateLanguage();

    // Load message database

    try {

        const response = await fetch(
            "messages.json?v=3"
        );

        if (!response.ok) {

            throw new Error(
                "Messages could not be loaded."
            );

        }

        messages = await response.json();

        ready = true;

        showMessage(true);

    } catch (error) {

        console.error(error);

        if (
            mood !== "sad" &&
            mood !== "stressed"
        ) {

            messageElement.textContent =
                translations[language].error;

        }
    }
}


// Start application

initialize();


// ==========================================
// AUTOMATIC TIME-BASED MESSAGES
// ==========================================

// Detect the local time of her device

function getTimeOfDay() {

    const hour = new Date().getHours();

    if (hour < 5) return "night";
    if (hour < 12) return "morning";
    if (hour < 14) return "noon";
    if (hour < 18) return "afternoon";
    if (hour < 23) return "evening";

    return "night";
}


// ==========================================
// AUTOMATIC GREETING
// ==========================================

function updateGreeting() {

    const time = getTimeOfDay();

    const nicknames = language === "de"
        ? [
            "mein Herz",
            "Herzii",
            "meine Liebe",
            "meine Schöne",
            "Mamacita",
            "Beauty",
            "Gorgeous"
        ]
        : [
            "My Love",
            "Herzii",
            "Sweetheart",
            "Mamacita",
            "Beauty",
            "Gorgeous"
        ];

    const greetings = {

        de: {
            morning: "Guten Morgen",
            noon: "Hey",
            afternoon: "Schönen Nachmittag",
            evening: "Guten Abend",
            night: "Gute Nacht"
        },

        en: {
            morning: "Good morning",
            noon: "Hey",
            afternoon: "Good afternoon",
            evening: "Good evening",
            night: "Good night"
        }

    };

    const nickname = randomItem(nicknames);

    greetingElement.textContent =
        `${greetings[language][time]}, ${nickname}! ♡`;
}


// ==========================================
// CHECK IF A MESSAGE FITS THE CURRENT TIME
// ==========================================

function isTimeAppropriate(text) {

    const time = getTimeOfDay();

    const content = text.toLowerCase();

    const timeWords = {

        morning: [
            /\bmorgen\b/i,
            /morgens/i,
            /frühstück/i,
            /aufwachen/i,
            /aufstehen/i,
            /morgenkaffee/i,
            /start in den tag/i,
            /start in deinen tag/i,
            /morning/i,
            /breakfast/i,
            /wake up/i,
            /waking up/i,
            /start your day/i,
            /start to your day/i
        ],

        noon: [
            /mittagessen/i,
            /\bmittag\b/i,
            /\blunch\b/i,
            /\bnoon\b/i
        ],

        afternoon: [
            /nachmittag/i,
            /afternoon/i
        ],

        evening: [
            /abend/i,
            /feierabend/i,
            /evening/i,
            /tonight/i,
            /dinner/i
        ],

        night: [
            /\bnacht\b/i,
            /gute nacht/i,
            /schlaf schön/i,
            /schlaf gut/i,
            /schlafenszeit/i,
            /einschlafen/i,
            /erholsamen schlaf/i,
            /schöne träume/i,
            /süße träume/i,
            /\bnight\b/i,
            /goodnight/i,
            /sleep/i,
            /sweet dreams/i,
            /bedtime/i
        ]

    };

    // Remove references to tomorrow before checking
    // so "morgen wird ein schöner Tag" is not
    // automatically treated as a morning greeting.

    const cleanedContent = content
        .replace(/\bmorgen wird\b/g, "zukünftig wird")
        .replace(/\bbis morgen\b/g, "")
        .replace(/\bfür morgen\b/g, "")
        .replace(/\btomorrow\b/g, "");

    const allowedTimes = {

        morning: ["morning"],

        noon: ["noon"],

        afternoon: ["afternoon", "noon"],

        evening: ["evening"],

        night: ["night"]

    };

    const allowed = allowedTimes[time];

    for (const [period, patterns] of
        Object.entries(timeWords)) {

        const matches = patterns.some(
            pattern => pattern.test(cleanedContent)
        );

        if (matches && !allowed.includes(period)) {

            return false;

        }
    }

    return true;
}


// ==========================================
// TIME-BASED MESSAGE CATEGORIES
// ==========================================

function getRegularCategories() {

    const time = getTimeOfDay();

    const categories = [

        "friendship",
        "feminine",
        "motivation",
        "positive",
        "funny"

    ];

    if (time === "morning") {

        categories.push(
            "morning",
            "morning",
            "morning"
        );

    }

    if (
        time === "noon" ||
        time === "afternoon"
    ) {

        categories.push(
            "daytime",
            "daytime",
            "daytime"
        );

    }

    if (
        time === "evening" ||
        time === "night"
    ) {

        categories.push(
            "evening",
            "evening",
            "evening"
        );

    }

    if (
        dueDate &&
        !birthDate &&
        Math.random() < 0.05
    ) {

        categories.push("pregnancy");

    }

    if (
        birthDate &&
        Math.random() < 0.05
    ) {

        categories.push("mommy");

    }

    return categories;
}


// ==========================================
// SELECT ONLY TIME-APPROPRIATE MESSAGES
// WITHOUT REPETITIONS
// ==========================================

function getUniqueMessage(category) {

    const pool = messages[language]?.[category] || [];

    if (!pool.length) return null;

    const key =
        `bestie-used-${language}-${category}`;

    let used;

    try {

        used = JSON.parse(
            localStorage.getItem(key) || "[]"
        );

        if (!Array.isArray(used)) {

            used = [];

        }

    } catch {

        used = [];

    }

    // Filter messages by current local time

    const matchingIndices = pool
        .map((text, index) => ({
            text,
            index
        }))
        .filter(item =>
            isTimeAppropriate(item.text)
        )
        .map(item => item.index);

    if (!matchingIndices.length) {

        return null;

    }

    let available = matchingIndices.filter(
        index => !used.includes(index)
    );

    // Reset only the current matching messages
    // when all of them have already been shown

    if (!available.length) {

        const lastIndex = used[used.length - 1];

        used = used.filter(
            index => !matchingIndices.includes(index)
        );

        available = matchingIndices.filter(
            index => index !== lastIndex
        );

        if (!available.length) {

            available = matchingIndices;

        }
    }

    const selected = randomItem(available);

    used.push(selected);

    localStorage.setItem(
        key,
        JSON.stringify(used)
    );

    return personalizeMessage(pool[selected]);
}


// ==========================================
// TIME-APPROPRIATE FALLBACK MESSAGES
// ==========================================

const timeFallbacks = {

    de: {

        morning: [
            "Guten Morgen, mein Herz! Ich wünsche dir einen wunderschönen Start in den Tag. ♡",
            "Einen wunderschönen Morgen, Herzii! Ganz viele Küsschen von mir.",
            "Good morning, Gorgeous! Stay sexy, stay classy!"
        ],

        noon: [
            "Mein Herz, ich schicke dir eine kleine Portion Liebe für zwischendurch.",
            "Ich wünsche dir eine schöne Mittagspause, meine Liebe!",
            "Ein dickes Küsschen für dich, Mamacita!"
        ],

        afternoon: [
            "Ich wünsche dir einen wunderschönen Nachmittag, Herzii!",
            "Eine kleine Aufmerksamkeit für dich, meine Schöne.",
            "Falls du mich noch nicht vermisst hast, wäre jetzt ein guter Zeitpunkt dafür."
        ],

        evening: [
            "Ich wünsche dir einen wunderschönen und gemütlichen Abend, mein Herz.",
            "Mach es dir schön gemütlich, Mamacita. Ganz viel Liebe von mir!",
            "Einen wunderschönen Abend für dich, meine Schöne. ♡"
        ],

        night: [
            "Schlaf schön, mein Herz. Ich wünsche dir die schönsten Träume.",
            "Ein Gute-Nacht-Küsschen für dich, Herzii!",
            "Ich wünsche dir eine friedliche Nacht, meine Liebe. ♡"
        ]

    },

    en: {

        morning: [
            "Good morning, my love! Wishing you a beautiful start to your day.",
            "Good morning, Herzii! Sending you lots of kisses.",
            "Rise and shine, Gorgeous! Stay sexy, stay classy!"
        ],

        noon: [
            "Sending you a little extra love, Sweetheart.",
            "Enjoy your lunch break, my love!",
            "A little kiss from me to you, Mamacita!"
        ],

        afternoon: [
            "Wishing you a beautiful afternoon, Herzii!",
            "A little surprise for my beautiful girl.",
            "If you haven't missed me yet, now would be a good time."
        ],

        evening: [
            "Wishing you a beautiful and cozy evening, my love.",
            "Get cozy, Mamacita. Sending you lots of love!",
            "Have a wonderful evening, Gorgeous. ♡"
        ],

        night: [
            "Sleep well, my love. Wishing you the sweetest dreams.",
            "A little goodnight kiss for you, Herzii!",
            "Wishing you a peaceful night, Sweetheart. ♡"
        ]

    }

};


// ==========================================
// DISPLAY TIME- AND MOOD-BASED MESSAGES
// ==========================================

function showMessage(preferSpecial = false) {

    document.getElementById("quran-card").hidden =
        true;

    const time = getTimeOfDay();

    // Sad or stressed

    if (
        mood === "sad" ||
        mood === "stressed"
    ) {

        const databaseMessage = ready
            ? getUniqueMessage(`mood_${mood}`)
            : null;

        const matchingComfort = comfort[language][mood]
            .filter(text =>
                isTimeAppropriate(text)
            );

        const available = matchingComfort.filter(
            text => text !== messageElement.textContent
        );

        const pool = available.length
            ? available
            : matchingComfort;

        const fallback = language === "de"

            ? "Mein Herz, ich denke an dich. Möge Allah deinem Herzen Frieden schenken. ♡"

            : "My love, I am thinking of you. May Allah bring peace to your heart. ♡";

        messageElement.textContent =
            databaseMessage ||
            randomItem(pool) ||
            fallback;

        showQuran();

        return;
    }

    if (!ready) return;

    const special = getSpecialCategories();

    const regular = getRegularCategories();

    let categories = [...regular];

    // Prioritize special occasions

    if (special.length) {

        categories = preferSpecial
            ? [...special]
            : [...regular, ...special];

    }

    // Adapt categories to selected mood

    if (mood) {

        const moodCategories = {

            happy: [
                "mood_happy",
                "feminine",
                "funny",
                "friendship"
            ],

            good: [
                "mood_good",
                "positive",
                "friendship",
                "feminine"
            ],

            neutral: [
                "mood_neutral",
                "positive",
                "friendship",
                "motivation"
            ]

        };

        categories = [
            ...(moodCategories[mood] || regular)
        ];

        // Add matching time categories

        if (time === "morning") {

            categories.push("morning", "morning");

        }

        if (
            time === "noon" ||
            time === "afternoon"
        ) {

            categories.push("daytime");

        }

        if (
            time === "evening" ||
            time === "night"
        ) {

            categories.push("evening", "evening");

        }
    }

    // Try available categories until
    // a suitable message has been found

    const remaining = categories.filter(
        category =>
            messages[language]?.[category]?.length
    );

    let text = null;

    while (remaining.length && !text) {

        const index = Math.floor(
            Math.random() * remaining.length
        );

        const category = remaining[index];

        remaining.splice(index, 1);

        text = getUniqueMessage(category);

    }

    // If no matching database message exists,
    // use a time-specific fallback

    messageElement.textContent =
        text ||
        randomItem(timeFallbacks[language][time]);

}


// ==========================================
// AUTOMATIC TIME UPDATE
// ==========================================

let previousTimeOfDay = getTimeOfDay();

// Check the device time every 30 seconds

function checkTimeChange() {

    const currentTimeOfDay = getTimeOfDay();

    if (currentTimeOfDay !== previousTimeOfDay) {

        previousTimeOfDay = currentTimeOfDay;

        updateGreeting();

        showMessage(true);

    }
}

setInterval(checkTimeChange, 30000);


// Check again when she returns to the website

document.addEventListener(
    "visibilitychange",
    () => {

        if (!document.hidden) {

            checkTimeChange();

        }

    }
);
