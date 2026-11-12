export type LangCode =
  | "en" | "zh" | "hi" | "es" | "fr" | "ar" | "bn" | "ru" | "pt" | "ur"
  | "id" | "de" | "ja" | "sw" | "mr" | "te" | "tr" | "ta" | "yue" | "vi"
  | "ko" | "it" | "tl" | "pl" | "uk" | "ms" | "fa" | "th" | "nl" | "ro";

export interface Language {
  code: LangCode;
  name: string;       // English name
  native: string;     // Native name
  flag: string;       // Emoji flag
  rtl?: boolean;
}

// 30 most spoken languages (total speakers, native + L2)
export const LANGUAGES: Language[] = [
  { code: "en",  name: "English",            native: "English",        flag: "🇬🇧" },
  { code: "zh",  name: "Mandarin Chinese",   native: "中文",            flag: "🇨🇳" },
  { code: "hi",  name: "Hindi",              native: "हिन्दी",            flag: "🇮🇳" },
  { code: "es",  name: "Spanish",            native: "Español",        flag: "🇪🇸" },
  { code: "fr",  name: "French",             native: "Français",       flag: "🇫🇷" },
  { code: "ar",  name: "Arabic",             native: "العربية",         flag: "🇸🇦", rtl: true },
  { code: "bn",  name: "Bengali",            native: "বাংলা",            flag: "🇧🇩" },
  { code: "ru",  name: "Russian",            native: "Русский",        flag: "🇷🇺" },
  { code: "pt",  name: "Portuguese",         native: "Português",      flag: "🇵🇹" },
  { code: "ur",  name: "Urdu",               native: "اردو",            flag: "🇵🇰", rtl: true },
  { code: "id",  name: "Indonesian",         native: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "de",  name: "German",             native: "Deutsch",        flag: "🇩🇪" },
  { code: "ja",  name: "Japanese",           native: "日本語",          flag: "🇯🇵" },
  { code: "sw",  name: "Swahili",            native: "Kiswahili",      flag: "🇰🇪" },
  { code: "mr",  name: "Marathi",            native: "मराठी",            flag: "🇮🇳" },
  { code: "te",  name: "Telugu",             native: "తెలుగు",            flag: "🇮🇳" },
  { code: "tr",  name: "Turkish",            native: "Türkçe",         flag: "🇹🇷" },
  { code: "ta",  name: "Tamil",              native: "தமிழ்",             flag: "🇮🇳" },
  { code: "yue", name: "Cantonese",          native: "粵語",            flag: "🇭🇰" },
  { code: "vi",  name: "Vietnamese",         native: "Tiếng Việt",     flag: "🇻🇳" },
  { code: "ko",  name: "Korean",             native: "한국어",           flag: "🇰🇷" },
  { code: "it",  name: "Italian",            native: "Italiano",       flag: "🇮🇹" },
  { code: "tl",  name: "Tagalog",            native: "Tagalog",        flag: "🇵🇭" },
  { code: "pl",  name: "Polish",             native: "Polski",         flag: "🇵🇱" },
  { code: "uk",  name: "Ukrainian",          native: "Українська",     flag: "🇺🇦" },
  { code: "ms",  name: "Malay",              native: "Bahasa Melayu",  flag: "🇲🇾" },
  { code: "fa",  name: "Persian",            native: "فارسی",           flag: "🇮🇷", rtl: true },
  { code: "th",  name: "Thai",               native: "ไทย",             flag: "🇹🇭" },
  { code: "nl",  name: "Dutch",              native: "Nederlands",     flag: "🇳🇱" },
  { code: "ro",  name: "Romanian",           native: "Română",         flag: "🇷🇴" },
];

export interface Translation {
  tagline: string;
  brandSub: string;
  obliterated: string;
  liveBadge: string;
  heroLine1: string;
  heroAll: string;
  heroLine2: string;
  heroLine3: string;
  heroSub: string;
  ventLabel: string;
  prompts: string[];
  placeholder: string;
  charCount: (n: number) => string;
  noSave: string;
  chooseWeapon: string;
  methods: { burn: [string, string]; explode: [string, string]; shred: [string, string]; vortex: [string, string] };
  cta: string;
  steps: { n: string; t: string; d: string }[];
  footer: string;
  language: string;
  intensity?: string;
  intensityHint?: (n: number) => string;
}

const T: Record<LangCode, Translation> = {
  en: {
    tagline: "STRESS ROOM",
    brandSub: "No filter. No memory. No mercy.",
    obliterated: "obliterated",
    liveBadge: "Live release valve",
    heroLine1: "Let out", heroAll: "all", heroLine2: "the rage and vent", heroLine3: "at whoever you want.",
    heroSub: "Type the rage, the rant, the thing you can't say. Pick how to destroy it. Watch it disappear forever.",
    ventLabel: "The Vent",
    prompts: ["What's eating you alive right now?", "Who do you need to tell off?", "What did today try to take from you?", "Spit out the thing you can't say out loud.", "What's the loudest thought in your head?"],
    placeholder: "GO. ALL CAPS IF YOU NEED TO. NO ONE'S READING.",
    charCount: (n) => `${n} characters of pure honesty`,
    noSave: "Nothing is saved. Ever.",
    chooseWeapon: "Choose your weapon",
    methods: { burn: ["BURN IT","Set the words on fire"], explode: ["BLOW IT UP","Detonate every letter"], shred: ["SHRED IT","Tear it into ribbons"], vortex: ["VOID IT","Suck it into the abyss"] },
    cta: "💥 OBLITERATE IT 💥",
    steps: [
      { n: "01", t: "Type it raw", d: "Whatever's burning a hole in your chest. Spelling? Don't care." },
      { n: "02", t: "Pick the chaos", d: "Burn, blow up, shred, or send it through a void. Your call." },
      { n: "03", t: "Watch it die", d: "It's gone. Forever. No screenshots, no logs, no evidence." },
    ],
    footer: "Built for the worst days. Stress Room · 100% local · 0% judgmental",
    language: "Language",
  },
  zh: {
    tagline: "压力房", brandSub: "无过滤。无记忆。无怜悯。", obliterated: "已粉碎", liveBadge: "实时释放阀",
    heroLine1: "把", heroAll: "所有", heroLine2: "怒火发泄出来", heroLine3: "对准任何你想骂的人。",
    heroSub: "写下愤怒、抱怨、不能说的话。选择毁灭方式。看着它永远消失。",
    ventLabel: "发泄区",
    prompts: ["现在什么让你抓狂？","你想训斥谁？","今天试图夺走你什么？","说出你不敢说出口的话。","你脑中最响的念头是什么？"],
    placeholder: "来吧。需要的话全大写。没人在看。",
    charCount: (n) => `${n} 个真心字符`, noSave: "永不保存。",
    chooseWeapon: "选择你的武器",
    methods: { burn: ["焚烧","点燃文字"], explode: ["爆破","炸毁每个字母"], shred: ["撕碎","撕成碎片"], vortex: ["吞噬","吸入深渊"] },
    cta: "💥 彻底毁灭 💥",
    steps: [
      { n: "01", t: "原始输入", d: "胸口烧着什么写什么。拼写？不在乎。" },
      { n: "02", t: "选择混乱", d: "烧、炸、撕、或扔进虚空。你决定。" },
      { n: "03", t: "看它消失", d: "永远消失。没有截图、日志或痕迹。" },
    ],
    footer: "为最糟糕的日子而生。压力房 · 100% 本地 · 0% 评判",
    language: "语言",
  },
  hi: {
    tagline: "स्ट्रेस रूम", brandSub: "कोई फ़िल्टर नहीं। कोई याद नहीं। कोई दया नहीं।", obliterated: "मिटाए गए", liveBadge: "लाइव रिलीज़ वाल्व",
    heroLine1: "निकालो", heroAll: "सारा", heroLine2: "गुस्सा और भड़ास", heroLine3: "जिस पर चाहो उतारो।",
    heroSub: "गुस्सा, शिकायत, अनकही बात लिखो। नष्ट करने का तरीका चुनो। हमेशा के लिए गायब होते देखो।",
    ventLabel: "वेंट",
    prompts: ["अभी क्या तुम्हें खा रहा है?","किसे डाँटना है?","आज ने क्या छीनना चाहा?","जो ज़ोर से नहीं कह सकते वो लिखो।","सिर में सबसे तेज़ विचार क्या है?"],
    placeholder: "लिखो। सब कैप्स में भी। कोई नहीं पढ़ रहा।",
    charCount: (n) => `${n} सच्चे अक्षर`, noSave: "कुछ सेव नहीं होता। कभी नहीं।",
    chooseWeapon: "अपना हथियार चुनो",
    methods: { burn: ["जला दो","शब्दों को आग लगाओ"], explode: ["उड़ा दो","हर अक्षर फोड़ दो"], shred: ["चीर दो","रिबन में फाड़ो"], vortex: ["शून्य में","गहराई में खींचो"] },
    cta: "💥 मिटा दो 💥",
    steps: [
      { n: "01", t: "कच्चा लिखो", d: "जो भी सीने में जल रहा है। स्पेलिंग? कोई परवाह नहीं।" },
      { n: "02", t: "अराजकता चुनो", d: "जलाओ, उड़ाओ, चीरो, या शून्य में भेजो। तुम्हारी पसंद।" },
      { n: "03", t: "मरते देखो", d: "गायब। हमेशा के लिए। कोई सबूत नहीं।" },
    ],
    footer: "सबसे बुरे दिनों के लिए। स्ट्रेस रूम · 100% लोकल · 0% जजमेंटल",
    language: "भाषा",
  },
  es: {
    tagline: "STRESS ROOM", brandSub: "Sin filtro. Sin memoria. Sin piedad.", obliterated: "destruidos", liveBadge: "Válvula de escape en vivo",
    heroLine1: "Saca", heroAll: "toda", heroLine2: "la rabia y desahógate", heroLine3: "contra quien quieras.",
    heroSub: "Escribe la rabia, el desahogo, lo que no puedes decir. Elige cómo destruirlo. Míralo desaparecer para siempre.",
    ventLabel: "El Desahogo",
    prompts: ["¿Qué te está consumiendo ahora?","¿A quién necesitas mandar a paseo?","¿Qué intentó quitarte hoy?","Escupe lo que no te atreves a decir.","¿Cuál es el pensamiento más fuerte en tu cabeza?"],
    placeholder: "VA. EN MAYÚSCULAS SI HACE FALTA. NADIE LEE.",
    charCount: (n) => `${n} caracteres de pura honestidad`, noSave: "Nada se guarda. Nunca.",
    chooseWeapon: "Elige tu arma",
    methods: { burn: ["QUEMARLO","Prende fuego a las palabras"], explode: ["VOLARLO","Detona cada letra"], shred: ["TRITURAR","Hazlo trizas"], vortex: ["AL VACÍO","Aspíralo al abismo"] },
    cta: "💥 ANIQUÍLALO 💥",
    steps: [
      { n: "01", t: "Escríbelo crudo", d: "Lo que te quema el pecho. ¿Ortografía? Da igual." },
      { n: "02", t: "Elige el caos", d: "Quema, vuela, tritura o manda al vacío. Tú decides." },
      { n: "03", t: "Míralo morir", d: "Se fue. Para siempre. Sin capturas, sin registros." },
    ],
    footer: "Hecho para los peores días. Stress Room · 100% local · 0% juicio",
    language: "Idioma",
  },
  fr: {
    tagline: "STRESS ROOM", brandSub: "Sans filtre. Sans mémoire. Sans pitié.", obliterated: "anéantis", liveBadge: "Soupape de décharge en direct",
    heroLine1: "Sors", heroAll: "toute", heroLine2: "la rage et défoule-toi", heroLine3: "sur qui tu veux.",
    heroSub: "Tape la rage, le ras-le-bol, ce que tu ne peux pas dire. Choisis comment le détruire. Regarde-le disparaître à jamais.",
    ventLabel: "L'Exutoire",
    prompts: ["Qu'est-ce qui te ronge là ?","À qui veux-tu en mettre une ?","Que t'a pris cette journée ?","Crache ce que tu n'oses pas dire.","Quelle est la pensée la plus forte dans ta tête ?"],
    placeholder: "VAS-Y. TOUT EN MAJUSCULES S'IL LE FAUT. PERSONNE NE LIT.",
    charCount: (n) => `${n} caractères de pure honnêteté`, noSave: "Rien n'est gardé. Jamais.",
    chooseWeapon: "Choisis ton arme",
    methods: { burn: ["BRÛLER","Mets le feu aux mots"], explode: ["EXPLOSER","Fais sauter chaque lettre"], shred: ["DÉCHIQUETER","En fines lanières"], vortex: ["NÉANT","Aspire dans l'abîme"] },
    cta: "💥 ANÉANTIR 💥",
    steps: [
      { n: "01", t: "Écris brut", d: "Tout ce qui brûle ta poitrine. L'orthographe ? On s'en fout." },
      { n: "02", t: "Choisis le chaos", d: "Brûler, exploser, déchiqueter ou jeter au vide." },
      { n: "03", t: "Regarde mourir", d: "Parti. Pour toujours. Aucune trace." },
    ],
    footer: "Fait pour les pires jours. Stress Room · 100% local · 0% jugement",
    language: "Langue",
  },
  ar: {
    tagline: "غرفة التوتر", brandSub: "بلا فلتر. بلا ذاكرة. بلا رحمة.", obliterated: "مُمحاة", liveBadge: "صمام تنفيس مباشر",
    heroLine1: "أخرج", heroAll: "كل", heroLine2: "غضبك وفرّغه", heroLine3: "على من تريد.",
    heroSub: "اكتب الغضب والشكوى وما لا تستطيع قوله. اختر طريقة التدمير. شاهده يختفي للأبد.",
    ventLabel: "منفذ التنفيس",
    prompts: ["ما الذي يقتلك الآن؟","من تريد أن توبخه؟","ماذا حاول هذا اليوم أن يأخذ منك؟","ابصق ما لا تستطيع قوله بصوت عالٍ.","ما أعلى فكرة في رأسك؟"],
    placeholder: "هيا. بأحرف كبيرة إن لزم. لا أحد يقرأ.",
    charCount: (n) => `${n} حرفًا من الصدق الخالص`, noSave: "لا يُحفظ شيء. أبدًا.",
    chooseWeapon: "اختر سلاحك",
    methods: { burn: ["احرقها","أشعل النار في الكلمات"], explode: ["فجّرها","فجّر كل حرف"], shred: ["مزقها","إلى أشرطة"], vortex: ["إلى العدم","ابتلعها في الهاوية"] },
    cta: "💥 محوها تمامًا 💥",
    steps: [
      { n: "٠١", t: "اكتب بلا تنقيح", d: "كل ما يحرق صدرك. الإملاء؟ لا يهم." },
      { n: "٠٢", t: "اختر الفوضى", d: "احرق، فجّر، مزّق أو ارسل للعدم." },
      { n: "٠٣", t: "شاهده يموت", d: "ذهب. للأبد. بلا أثر." },
    ],
    footer: "صُنعت لأسوأ الأيام. غرفة التوتر · ١٠٠٪ محلية · ٠٪ حكم",
    language: "اللغة",
  },
  bn: {
    tagline: "স্ট্রেস রুম", brandSub: "কোনো ফিল্টার না। স্মৃতি না। দয়া না।", obliterated: "ধ্বংস হয়েছে", liveBadge: "লাইভ মুক্তির ভাল্ব",
    heroLine1: "বের করো", heroAll: "সব", heroLine2: "রাগ আর উগরে দাও", heroLine3: "যার ওপর খুশি।",
    heroSub: "রাগ, ক্ষোভ, যা বলতে পারো না লেখো। ধ্বংসের উপায় বেছে নাও। চিরতরে অদৃশ্য হতে দেখো।",
    ventLabel: "ভেন্ট",
    prompts: ["এখন কী তোমাকে গ্রাস করছে?","কাকে শাসাতে চাও?","আজ কী কেড়ে নিতে চেয়েছিল?","জোরে বলতে না পারা কথা লেখো।","মাথায় সবচেয়ে জোরালো ভাবনা কী?"],
    placeholder: "যাও। দরকারে সব বড় হাতে। কেউ পড়ছে না।",
    charCount: (n) => `${n}টি সৎ অক্ষর`, noSave: "কিছু সংরক্ষণ হয় না।",
    chooseWeapon: "তোমার অস্ত্র বেছে নাও",
    methods: { burn: ["পুড়িয়ে দাও","শব্দে আগুন"], explode: ["উড়িয়ে দাও","প্রতিটি অক্ষর ফাটাও"], shred: ["ছিঁড়ে ফেলো","ফিতে করে দাও"], vortex: ["শূন্যে পাঠাও","গহ্বরে টেনে নাও"] },
    cta: "💥 ধ্বংস করো 💥",
    steps: [
      { n: "০১", t: "কাঁচা লেখো", d: "যা বুক জ্বালাচ্ছে। বানান? পরোয়া নেই।" },
      { n: "০২", t: "বিশৃঙ্খলা বেছে নাও", d: "পোড়াও, ফাটাও, ছেঁড়ো বা শূন্যে পাঠাও।" },
      { n: "০৩", t: "মরতে দেখো", d: "গেছে। চিরতরে। কোনো প্রমাণ নেই।" },
    ],
    footer: "সবচেয়ে খারাপ দিনের জন্য। স্ট্রেস রুম · ১০০% লোকাল · ০% বিচার",
    language: "ভাষা",
  },
  ru: {
    tagline: "СТРЕСС-КОМНАТА", brandSub: "Без фильтра. Без памяти. Без пощады.", obliterated: "уничтожено", liveBadge: "Живой клапан сброса",
    heroLine1: "Выпусти", heroAll: "всю", heroLine2: "ярость и оторвись", heroLine3: "на ком хочешь.",
    heroSub: "Напиши ярость, жалобу, то что не можешь сказать. Выбери способ уничтожения. Смотри, как это исчезает навсегда.",
    ventLabel: "Выход",
    prompts: ["Что тебя сейчас гложет?","Кому хочешь высказать?","Что сегодня пыталось у тебя отнять?","Выплюни то, что не сказать вслух.","Какая самая громкая мысль в голове?"],
    placeholder: "ДАВАЙ. КАПСОМ ЕСЛИ НАДО. НИКТО НЕ ЧИТАЕТ.",
    charCount: (n) => `${n} символов чистой честности`, noSave: "Ничего не сохраняется.",
    chooseWeapon: "Выбери оружие",
    methods: { burn: ["СЖЕЧЬ","Подожги слова"], explode: ["ВЗОРВАТЬ","Разнеси каждую букву"], shred: ["ИЗМЕЛЬЧИТЬ","Разорви в ленты"], vortex: ["В ПУСТОТУ","Засосать в бездну"] },
    cta: "💥 УНИЧТОЖИТЬ 💥",
    steps: [
      { n: "01", t: "Пиши как есть", d: "Всё, что жжёт грудь. Орфография? Плевать." },
      { n: "02", t: "Выбери хаос", d: "Сжечь, взорвать, изорвать или в пустоту." },
      { n: "03", t: "Смотри, как умирает", d: "Ушло. Навсегда. Никаких следов." },
    ],
    footer: "Сделано для худших дней. Стресс-комната · 100% локально · 0% осуждения",
    language: "Язык",
  },
  pt: {
    tagline: "STRESS ROOM", brandSub: "Sem filtro. Sem memória. Sem piedade.", obliterated: "obliterados", liveBadge: "Válvula de escape ao vivo",
    heroLine1: "Põe cá", heroAll: "toda", heroLine2: "a raiva e desabafa", heroLine3: "contra quem quiseres.",
    heroSub: "Escreve a raiva, o desabafo, o que não podes dizer. Escolhe como destruí-lo. Vê desaparecer para sempre.",
    ventLabel: "O Desabafo",
    prompts: ["O que te está a consumir agora?","A quem precisas de mandar passear?","O que tentou tirar-te o dia de hoje?","Cospe o que não dizes em voz alta.","Qual é o pensamento mais alto na tua cabeça?"],
    placeholder: "VAI. TUDO EM MAIÚSCULAS SE PRECISARES. NINGUÉM LÊ.",
    charCount: (n) => `${n} caracteres de pura honestidade`, noSave: "Nada é guardado. Nunca.",
    chooseWeapon: "Escolhe a tua arma",
    methods: { burn: ["QUEIMAR","Põe as palavras a arder"], explode: ["EXPLODIR","Detona cada letra"], shred: ["TRITURAR","Em tirinhas"], vortex: ["AO VAZIO","Suga para o abismo"] },
    cta: "💥 OBLITERAR 💥",
    steps: [
      { n: "01", t: "Escreve cru", d: "O que te queima o peito. Ortografia? Tanto faz." },
      { n: "02", t: "Escolhe o caos", d: "Queima, explode, tritura ou manda ao vazio." },
      { n: "03", t: "Vê morrer", d: "Foi-se. Para sempre. Sem provas." },
    ],
    footer: "Feito para os piores dias. Stress Room · 100% local · 0% julgamento",
    language: "Idioma",
  },
  ur: {
    tagline: "اسٹریس روم", brandSub: "کوئی فلٹر نہیں۔ یاد نہیں۔ رحم نہیں۔", obliterated: "ختم", liveBadge: "لائیو ریلیز والو",
    heroLine1: "نکالو", heroAll: "سارا", heroLine2: "غصہ اور بھڑاس", heroLine3: "جس پر چاہو نکالو۔",
    heroSub: "غصہ، شکوہ، جو نہیں کہہ سکتے لکھو۔ تباہی کا طریقہ چنو۔ ہمیشہ کے لیے غائب ہوتے دیکھو۔",
    ventLabel: "وینٹ",
    prompts: ["ابھی کیا تمہیں کھا رہا ہے؟","کسے ڈانٹنا ہے؟","آج نے کیا چھیننا چاہا؟","جو زور سے نہیں کہہ سکتے وہ لکھو۔","سر میں سب سے اونچی سوچ کیا ہے؟"],
    placeholder: "لکھو۔ بڑے حروف میں بھی۔ کوئی نہیں پڑھ رہا۔",
    charCount: (n) => `${n} سچے حروف`, noSave: "کچھ محفوظ نہیں ہوتا۔",
    chooseWeapon: "ہتھیار چنو",
    methods: { burn: ["جلا دو","الفاظ کو آگ"], explode: ["اڑا دو","ہر حرف پھاڑو"], shred: ["پھاڑ دو","ربن میں"], vortex: ["خلا میں","گہرائی میں"] },
    cta: "💥 مٹا دو 💥",
    steps: [
      { n: "۰۱", t: "کچا لکھو", d: "جو سینے میں جل رہا ہے۔ املا؟ پرواہ نہیں۔" },
      { n: "۰۲", t: "افراتفری چنو", d: "جلاؤ، اڑاؤ، پھاڑو یا خلا میں۔" },
      { n: "۰۳", t: "مرتے دیکھو", d: "گیا۔ ہمیشہ کے لیے۔" },
    ],
    footer: "بدترین دنوں کے لیے۔ اسٹریس روم · 100% لوکل · 0% جج",
    language: "زبان",
  },
  id: {
    tagline: "STRESS ROOM", brandSub: "Tanpa filter. Tanpa ingatan. Tanpa ampun.", obliterated: "dimusnahkan", liveBadge: "Katup pelepas langsung",
    heroLine1: "Lepaskan", heroAll: "semua", heroLine2: "amarahmu dan luapkan", heroLine3: "kepada siapa pun yang kau mau.",
    heroSub: "Tulis amarah, keluhan, hal yang tak bisa kau ucap. Pilih cara menghancurkannya. Saksikan lenyap selamanya.",
    ventLabel: "Pelampiasan",
    prompts: ["Apa yang menggerogotimu sekarang?","Siapa yang ingin kau marahi?","Apa yang coba diambil hari ini darimu?","Muntahkan yang tak bisa kau ucap.","Pikiran apa paling keras di kepalamu?"],
    placeholder: "AYO. HURUF BESAR JIKA PERLU. TAK ADA YANG BACA.",
    charCount: (n) => `${n} karakter kejujuran murni`, noSave: "Tidak ada yang disimpan.",
    chooseWeapon: "Pilih senjatamu",
    methods: { burn: ["BAKAR","Sulut kata-kata"], explode: ["LEDAKKAN","Hancurkan tiap huruf"], shred: ["CABIK","Sobek jadi pita"], vortex: ["KE HAMPA","Sedot ke jurang"] },
    cta: "💥 LENYAPKAN 💥",
    steps: [
      { n: "01", t: "Tulis mentah", d: "Apa pun yang membakar dadamu. Ejaan? Bodo amat." },
      { n: "02", t: "Pilih kekacauan", d: "Bakar, ledakkan, cabik, atau ke hampa." },
      { n: "03", t: "Saksikan mati", d: "Hilang. Selamanya. Tanpa jejak." },
    ],
    footer: "Dibuat untuk hari terburuk. Stress Room · 100% lokal · 0% menghakimi",
    language: "Bahasa",
  },
  de: {
    tagline: "STRESS ROOM", brandSub: "Kein Filter. Kein Gedächtnis. Keine Gnade.", obliterated: "vernichtet", liveBadge: "Live-Druckventil",
    heroLine1: "Lass", heroAll: "alle", heroLine2: "Wut raus und entlade dich", heroLine3: "an wem du willst.",
    heroSub: "Tipp die Wut, den Frust, das Unaussprechliche. Wähl die Zerstörung. Schau zu, wie es für immer verschwindet.",
    ventLabel: "Das Ventil",
    prompts: ["Was zerfrisst dich gerade?","Wem willst du die Meinung sagen?","Was wollte dir der Tag nehmen?","Spuck aus, was du nicht laut sagst.","Was ist der lauteste Gedanke?"],
    placeholder: "LEG LOS. NUR GROSSBUCHSTABEN WENN NÖTIG. NIEMAND LIEST.",
    charCount: (n) => `${n} Zeichen pure Ehrlichkeit`, noSave: "Nichts wird gespeichert. Nie.",
    chooseWeapon: "Wähl deine Waffe",
    methods: { burn: ["VERBRENNEN","Worte in Flammen"], explode: ["SPRENGEN","Jeden Buchstaben zerlegen"], shred: ["SCHREDDERN","In Streifen reißen"], vortex: ["INS NICHTS","In den Abgrund"] },
    cta: "💥 AUSLÖSCHEN 💥",
    steps: [
      { n: "01", t: "Roh tippen", d: "Was die Brust verbrennt. Rechtschreibung? Egal." },
      { n: "02", t: "Chaos wählen", d: "Verbrennen, sprengen, schreddern oder ins Nichts." },
      { n: "03", t: "Sterben sehen", d: "Weg. Für immer. Keine Spuren." },
    ],
    footer: "Für die schlimmsten Tage. Stress Room · 100% lokal · 0% Urteil",
    language: "Sprache",
  },
  ja: {
    tagline: "ストレスルーム", brandSub: "フィルターなし。記憶なし。容赦なし。", obliterated: "消去済み", liveBadge: "ライブ放出弁",
    heroLine1: "怒りを", heroAll: "全部", heroLine2: "吐き出して、ぶつけろ", heroLine3: "誰にでも好きな相手に。",
    heroSub: "怒り、愚痴、言えないことを書け。壊し方を選べ。永遠に消えるのを見ろ。",
    ventLabel: "ベント",
    prompts: ["今、何が君を蝕んでる？","誰に言ってやりたい？","今日は何を奪おうとした？","声に出せないことを吐き出せ。","頭の中で一番大きな声は？"],
    placeholder: "やれ。必要なら全部大文字。誰も読まない。",
    charCount: (n) => `純粋な本音 ${n} 文字`, noSave: "何も保存されない。",
    chooseWeapon: "武器を選べ",
    methods: { burn: ["燃やす","言葉に火を"], explode: ["爆破","一文字ずつ吹き飛ばせ"], shred: ["切り裂け","リボンに"], vortex: ["虚無へ","深淵へ吸い込め"] },
    cta: "💥 抹消 💥",
    steps: [
      { n: "01", t: "生のまま書け", d: "胸を焼くものを。スペルなんて気にするな。" },
      { n: "02", t: "混沌を選べ", d: "燃やす、爆破、切り裂く、虚無へ。" },
      { n: "03", t: "死ぬのを見ろ", d: "消えた。永遠に。証拠なし。" },
    ],
    footer: "最悪の日のために。ストレスルーム · 100% ローカル · 0% 批判",
    language: "言語",
  },
  sw: {
    tagline: "CHUMBA CHA MSONGO", brandSub: "Bila kichujio. Bila kumbukumbu. Bila huruma.", obliterated: "vimeangamizwa", liveBadge: "Kifaa cha kutoa shinikizo",
    heroLine1: "Toa", heroAll: "yote", heroLine2: "hasira na ufoke", heroLine3: "kwa yeyote unayetaka.",
    heroSub: "Andika hasira, malalamiko, usichoweza kusema. Chagua jinsi ya kukiharibu. Tazama kikitoweka milele.",
    ventLabel: "Mahali pa kufoka",
    prompts: ["Ni nini kinakula sasa hivi?","Ni nani unataka kumkemea?","Leo ilijaribu kukunyang'anya nini?","Tema usichoweza kusema kwa sauti.","Wazo gani lina sauti zaidi kichwani?"],
    placeholder: "ENDELEA. HERUFI KUBWA IKIWA NI LAZIMA. HAKUNA ANAYESOMA.",
    charCount: (n) => `Herufi ${n} za ukweli mtupu`, noSave: "Hakuna kinachohifadhiwa.",
    chooseWeapon: "Chagua silaha yako",
    methods: { burn: ["CHOMA","Washa moto maneno"], explode: ["LIPUA","Vunja kila herufi"], shred: ["RARUA","Vipande vidogo"], vortex: ["UTUPU","Vutwa shimoni"] },
    cta: "💥 ANGAMIZA 💥",
    steps: [
      { n: "01", t: "Andika ghafi", d: "Chochote kinachochoma kifua. Tahajia? Hakuna haja." },
      { n: "02", t: "Chagua machafuko", d: "Choma, lipua, rarua au utupe." },
      { n: "03", t: "Tazama kikifa", d: "Kimekwenda. Milele. Bila ushahidi." },
    ],
    footer: "Imeundwa kwa siku mbaya. Chumba cha Msongo · 100% ndani · 0% kuhukumu",
    language: "Lugha",
  },
  mr: {
    tagline: "स्ट्रेस रूम", brandSub: "फिल्टर नाही. आठवण नाही. दया नाही.", obliterated: "नष्ट झाले", liveBadge: "थेट सोडवणी झडप",
    heroLine1: "काढ", heroAll: "सगळा", heroLine2: "राग आणि भडास", heroLine3: "ज्याच्यावर हवं त्याच्यावर.",
    heroSub: "राग, तक्रार, जे बोलू शकत नाही ते लिही. नष्ट करण्याचा मार्ग निवड. कायमचं अदृश्य होताना बघ.",
    ventLabel: "व्हेंट",
    prompts: ["आत्ता काय तुला खातंय?","कोणाला सुनवायचंय?","आजने काय हिरावायचा प्रयत्न केला?","मोठ्याने न बोलण्याजोगं थुंक.","डोक्यातला सगळ्यात मोठा विचार कोणता?"],
    placeholder: "लिही. लागल्यास कॅपिटलमध्ये. कोणी वाचत नाही.",
    charCount: (n) => `${n} खरी अक्षरे`, noSave: "काहीही जतन होत नाही.",
    chooseWeapon: "तुझं शस्त्र निवड",
    methods: { burn: ["जाळ","शब्दांना आग"], explode: ["उडव","प्रत्येक अक्षर फोड"], shred: ["फाड","रिबनमध्ये"], vortex: ["शून्यात","खोलात ओढ"] },
    cta: "💥 नष्ट कर 💥",
    steps: [
      { n: "०१", t: "कच्चं लिही", d: "छातीत जळतंय ते. स्पेलिंग? पर्वा नाही." },
      { n: "०२", t: "गोंधळ निवड", d: "जाळ, उडव, फाड किंवा शून्यात." },
      { n: "०३", t: "मरताना बघ", d: "गेलं. कायमचं. पुरावा नाही." },
    ],
    footer: "वाईट दिवसांसाठी. स्ट्रेस रूम · १००% लोकल · ०% न्याय",
    language: "भाषा",
  },
  te: {
    tagline: "స్ట్రెస్ రూమ్", brandSub: "ఫిల్టర్ లేదు. జ్ఞాపకం లేదు. దయ లేదు.", obliterated: "నాశనమైనవి", liveBadge: "లైవ్ విడుదల వాల్వ్",
    heroLine1: "తీసుకురా", heroAll: "మొత్తం", heroLine2: "కోపం, ప్రేలాడు", heroLine3: "ఎవరిమీద కావాలంటే వారిమీద.",
    heroSub: "కోపం, ఫిర్యాదు, చెప్పలేనిది రాయి. నాశన మార్గం ఎంచుకో. ఎప్పటికీ మాయమవ్వడం చూడు.",
    ventLabel: "వెంట్",
    prompts: ["ఇప్పుడు నిన్ను ఏది తింటోంది?","ఎవరిని తిట్టాలి?","ఈరోజు ఏం లాగాలనుకుంది?","గట్టిగా చెప్పలేనిది ఉమ్మెయ్యి.","తలలో అత్యంత గట్టి ఆలోచన ఏది?"],
    placeholder: "రాయి. అవసరమైతే పెద్ద అక్షరాలతో. ఎవరూ చదవట్లేదు.",
    charCount: (n) => `${n} నిజమైన అక్షరాలు`, noSave: "ఏదీ సేవ్ కాదు.",
    chooseWeapon: "నీ ఆయుధం ఎంచుకో",
    methods: { burn: ["తగలబెట్టు","మాటలకు మంట"], explode: ["పేల్చు","ప్రతి అక్షరం పగలగొట్టు"], shred: ["చీల్చు","రిబ్బన్లుగా"], vortex: ["శూన్యంలోకి","లోతుల్లోకి"] },
    cta: "💥 నాశనం చేయి 💥",
    steps: [
      { n: "౦౧", t: "ముడిగా రాయి", d: "ఛాతిలో మండుతున్నదంతా. స్పెల్లింగ్? అవసరం లేదు." },
      { n: "౦౨", t: "గందరగోళం ఎంచుకో", d: "కాల్చు, పేల్చు, చీల్చు లేదా శూన్యంలోకి." },
      { n: "౦౩", t: "చావడం చూడు", d: "పోయింది. ఎప్పటికీ. ఆధారం లేదు." },
    ],
    footer: "చెత్త రోజుల కోసం. స్ట్రెస్ రూమ్ · 100% లోకల్ · 0% తీర్పు",
    language: "భాష",
  },
  tr: {
    tagline: "STRES ODASI", brandSub: "Filtresiz. Hafızasız. Acımasız.", obliterated: "yok edildi", liveBadge: "Canlı tahliye vanası",
    heroLine1: "Çıkar", heroAll: "tüm", heroLine2: "öfkeni ve boşal", heroLine3: "kime istersen.",
    heroSub: "Öfkeyi, isyanı, söyleyemediğini yaz. Nasıl yok edileceğini seç. Sonsuza dek kaybolmasını izle.",
    ventLabel: "Boşalma",
    prompts: ["Şu an seni ne kemiriyor?","Kime ağzının payını vermek istiyorsun?","Bugün senden ne almaya çalıştı?","Sesli söyleyemediğini tükür.","Kafandaki en yüksek düşünce ne?"],
    placeholder: "HADİ. GEREKİRSE BÜYÜK HARFLE. KİMSE OKUMUYOR.",
    charCount: (n) => `${n} saf dürüstlük karakteri`, noSave: "Hiçbir şey kaydedilmiyor.",
    chooseWeapon: "Silahını seç",
    methods: { burn: ["YAK","Kelimeleri tutuştur"], explode: ["PATLAT","Her harfi paramparça et"], shred: ["PARÇALA","Şeritlere ayır"], vortex: ["BOŞLUĞA","Uçuruma çek"] },
    cta: "💥 YOK ET 💥",
    steps: [
      { n: "01", t: "Ham yaz", d: "Göğsünü yakan ne varsa. Yazım? Umurunda olmasın." },
      { n: "02", t: "Kaosu seç", d: "Yak, patlat, parçala ya da boşluğa." },
      { n: "03", t: "Ölmesini izle", d: "Gitti. Sonsuza dek. İz yok." },
    ],
    footer: "En kötü günler için. Stres Odası · 100% yerel · 0% yargı",
    language: "Dil",
  },
  ta: {
    tagline: "ஸ்ட்ரெஸ் ரூம்", brandSub: "வடிகட்டியில்லை. நினைவில்லை. கருணையில்லை.", obliterated: "அழிக்கப்பட்டவை", liveBadge: "நேரடி வெளியேற்ற வால்வு",
    heroLine1: "வெளியே கொட்டு", heroAll: "முழு", heroLine2: "கோபத்தையும் பறக்கவிடு", heroLine3: "யார்மீதும் நீ விரும்பியவர் மீது.",
    heroSub: "கோபம், புகார், சொல்ல முடியாததை எழுது. அழிக்கும் வழியைத் தேர்வுசெய். என்றென்றும் மறையும் வரை பார்.",
    ventLabel: "வெண்ட்",
    prompts: ["இப்போது உன்னை என்ன தின்கிறது?","யாரிடம் கோபம் காட்ட வேண்டும்?","இன்று என்ன பறிக்க முயன்றது?","சத்தமாக சொல்ல முடியாததை துப்பு.","தலையில் மிக சத்தமான எண்ணம் என்ன?"],
    placeholder: "எழுது. தேவைப்பட்டால் கேப்ஸ். யாரும் படிக்கவில்லை.",
    charCount: (n) => `${n} உண்மையான எழுத்துக்கள்`, noSave: "எதுவும் சேமிக்கப்படவில்லை.",
    chooseWeapon: "உன் ஆயுதத்தைத் தேர்வுசெய்",
    methods: { burn: ["எரி","வார்த்தைகளுக்கு நெருப்பு"], explode: ["வெடி","ஒவ்வொரு எழுத்தையும் வெடிக்க"], shred: ["கிழி","ரிப்பன்களாக"], vortex: ["வெறுமையில்","ஆழத்தில் இழு"] },
    cta: "💥 அழி 💥",
    steps: [
      { n: "01", t: "மூலமாக எழுது", d: "மார்பை எரிப்பது எதுவாயினும். எழுத்துப்பிழை? கவலையில்லை." },
      { n: "02", t: "குழப்பம் தேர்வு", d: "எரி, வெடி, கிழி அல்லது வெறுமையில்." },
      { n: "03", t: "சாவதை பார்", d: "போய்விட்டது. என்றென்றும். தடயம் இல்லை." },
    ],
    footer: "மோசமான நாட்களுக்காக. ஸ்ட்ரெஸ் ரூம் · 100% லோக்கல் · 0% தீர்ப்பு",
    language: "மொழி",
  },
  yue: {
    tagline: "壓力房", brandSub: "冇濾鏡。冇記憶。冇憐憫。", obliterated: "炸毀咗", liveBadge: "即時釋放閥",
    heroLine1: "將", heroAll: "所有", heroLine2: "怒火發洩出嚟", heroLine3: "鬧任何你想鬧嘅人。",
    heroSub: "寫低憤怒、發牢騷、講唔出口嘅嘢。揀方式毀滅佢。睇住佢永遠消失。",
    ventLabel: "發洩位",
    prompts: ["而家有咩咬住你？","想鬧邊個？","今日想搶走你啲乜？","講唔出口嘅嘢吐出嚟。","腦入面最大聲嗰個諗法係？"],
    placeholder: "落手。要嘅話全大階。冇人睇。",
    charCount: (n) => `${n} 個真心字`, noSave: "永遠唔會儲存。",
    chooseWeapon: "揀你嘅武器",
    methods: { burn: ["燒晒","點燃文字"], explode: ["炸晒","每個字母都炸"], shred: ["撕碎","變成絲帶"], vortex: ["送入虛無","吸入深淵"] },
    cta: "💥 徹底毀滅 💥",
    steps: [
      { n: "01", t: "原汁原味打", d: "胸口燒緊乜就打乜。串字？唔理。" },
      { n: "02", t: "揀混亂", d: "燒、炸、撕或者送入虛無。" },
      { n: "03", t: "睇住佢死", d: "走咗。永遠。冇證據。" },
    ],
    footer: "為最差嘅日子而設。壓力房 · 100% 本地 · 0% 評判",
    language: "語言",
  },
  vi: {
    tagline: "PHÒNG XẢ STRESS", brandSub: "Không lọc. Không nhớ. Không thương xót.", obliterated: "đã hủy diệt", liveBadge: "Van xả trực tiếp",
    heroLine1: "Trút", heroAll: "hết", heroLine2: "cơn giận và xả", heroLine3: "vào bất kỳ ai bạn muốn.",
    heroSub: "Gõ cơn giận, lời than, điều không thể nói. Chọn cách hủy diệt. Nhìn nó biến mất mãi mãi.",
    ventLabel: "Lỗ thông",
    prompts: ["Cái gì đang gặm nhấm bạn?","Muốn mắng ai?","Hôm nay muốn lấy gì của bạn?","Nhổ ra điều không dám nói.","Suy nghĩ to nhất trong đầu là gì?"],
    placeholder: "GÕ ĐI. CHỮ HOA NẾU CẦN. KHÔNG AI ĐỌC.",
    charCount: (n) => `${n} ký tự chân thật`, noSave: "Không lưu gì cả.",
    chooseWeapon: "Chọn vũ khí",
    methods: { burn: ["ĐỐT","Châm lửa cho chữ"], explode: ["NỔ TUNG","Phá tan từng chữ"], shred: ["XÉ NÁT","Thành dải"], vortex: ["VÀO HƯ KHÔNG","Hút vào vực"] },
    cta: "💥 XÓA SỔ 💥",
    steps: [
      { n: "01", t: "Gõ thô", d: "Bất cứ thứ gì đang đốt ngực. Chính tả? Mặc kệ." },
      { n: "02", t: "Chọn hỗn loạn", d: "Đốt, nổ, xé hoặc đẩy vào hư không." },
      { n: "03", t: "Nhìn nó chết", d: "Đi rồi. Mãi mãi. Không dấu vết." },
    ],
    footer: "Dành cho những ngày tệ nhất. Phòng Xả Stress · 100% local · 0% phán xét",
    language: "Ngôn ngữ",
  },
  ko: {
    tagline: "스트레스 룸", brandSub: "필터 없음. 기억 없음. 자비 없음.", obliterated: "소멸됨", liveBadge: "실시간 방출 밸브",
    heroLine1: "분노를", heroAll: "전부", heroLine2: "쏟아내고 풀어버려", heroLine3: "원하는 누구에게든.",
    heroSub: "분노, 푸념, 말 못한 것을 써라. 파괴 방식을 골라라. 영원히 사라지는 걸 봐라.",
    ventLabel: "분출구",
    prompts: ["지금 무엇이 너를 갉아먹나?","누구한테 한마디 하고 싶나?","오늘이 무엇을 빼앗으려 했나?","입 밖에 못 낸 말을 뱉어라.","머릿속 가장 큰 목소리는?"],
    placeholder: "써라. 필요하면 전부 대문자. 아무도 안 읽는다.",
    charCount: (n) => `순수한 솔직함 ${n}자`, noSave: "아무것도 저장되지 않는다.",
    chooseWeapon: "무기를 골라라",
    methods: { burn: ["불태우기","단어에 불을"], explode: ["폭파","글자마다 터뜨려"], shred: ["갈가리","리본으로"], vortex: ["허공으로","심연으로 빨아들여"] },
    cta: "💥 소멸시켜라 💥",
    steps: [
      { n: "01", t: "날것 그대로", d: "가슴을 태우는 무엇이든. 맞춤법? 신경 꺼." },
      { n: "02", t: "혼돈을 골라", d: "태우거나 터뜨리거나 찢거나 허공으로." },
      { n: "03", t: "사라짐을 봐", d: "갔다. 영원히. 흔적 없음." },
    ],
    footer: "최악의 날을 위해. 스트레스 룸 · 100% 로컬 · 0% 판단",
    language: "언어",
  },
  it: {
    tagline: "STRESS ROOM", brandSub: "Senza filtro. Senza memoria. Senza pietà.", obliterated: "distrutti", liveBadge: "Valvola di sfogo in diretta",
    heroLine1: "Tira fuori", heroAll: "tutta", heroLine2: "la rabbia e sfogati", heroLine3: "contro chi vuoi tu.",
    heroSub: "Scrivi la rabbia, lo sfogo,\nciò che non puoi dire.\nScegli come distruggerlo.\nGuardalo sparire per sempre.",
    ventLabel: "Lo Sfogo",
    prompts: ["Cosa ti sta divorando adesso?","A chi vuoi mandarne quattro?","Cosa ha tentato di toglierti oggi?","Sputa fuori quello che non osi dire.","Qual è il pensiero più forte nella tua testa?"],
    placeholder: "VAI. TUTTO MAIUSCOLO SE SERVE. NESSUNO LEGGE.",
    charCount: (n) => `${n} caratteri di pura onestà`, noSave: "Non si salva niente. Mai.",
    chooseWeapon: "Scegli la tua arma",
    methods: { burn: ["BRUCIA","Dai fuoco alle parole"], explode: ["FALLO ESPLODERE","Detona ogni lettera"], shred: ["TRITA","A strisce sottili"], vortex: ["NEL VUOTO","Risucchia nell'abisso"] },
    cta: "💥 ANNIENTA TUTTO 💥",
    steps: [
      { n: "01", t: "Scrivi crudo", d: "Quello che ti brucia il petto. Ortografia? Chissene." },
      { n: "02", t: "Scegli il caos", d: "Brucia, fai esplodere, trita o manda nel vuoto." },
      { n: "03", t: "Guardalo morire", d: "Sparito. Per sempre. Nessuna traccia." },
    ],
    footer: "Fatto per i giorni peggiori. Stress Room · 100% locale · 0% giudizio",
    language: "Lingua",
  },
  tl: {
    tagline: "STRESS ROOM", brandSub: "Walang filter. Walang alaala. Walang awa.", obliterated: "winasak", liveBadge: "Live release valve",
    heroLine1: "Ilabas", heroAll: "lahat", heroLine2: "ng galit at iluwa", heroLine3: "kung kanino mo gusto.",
    heroSub: "Isulat ang galit, ang reklamo, ang hindi mo masabi. Piliin kung paano sirain. Panoorin itong mawala magpakailanman.",
    ventLabel: "Ang Bukasan",
    prompts: ["Ano'ng kumakain sa'yo ngayon?","Sino'ng gusto mong sabihan?","Ano'ng sinubukang kunin sa'yo ngayong araw?","Iluwa ang hindi mo masabi nang malakas.","Ano'ng pinakamalakas na isip sa ulo mo?"],
    placeholder: "SIGE. LAHAT CAPS KUNG KAILANGAN. WALANG NAGBABASA.",
    charCount: (n) => `${n} character ng totoo`, noSave: "Walang itinatabi. Kailanman.",
    chooseWeapon: "Piliin ang iyong sandata",
    methods: { burn: ["SUNUGIN","Sindihan ang mga salita"], explode: ["PASABUGIN","Patumbahin bawat letra"], shred: ["PUNITIN","Maging laso"], vortex: ["SA WALANG-HANGGAN","Sipsipin sa kailaliman"] },
    cta: "💥 LIPULIN 💥",
    steps: [
      { n: "01", t: "Hilaw na isulat", d: "Anumang sumusunog sa dibdib. Spelling? Hindi mahalaga." },
      { n: "02", t: "Piliin ang kaguluhan", d: "Sunugin, pasabugin, punitin o ipadala sa wala." },
      { n: "03", t: "Panoorin mamatay", d: "Wala na. Magpakailanman. Walang ebidensya." },
    ],
    footer: "Para sa pinakamasamang araw. Stress Room · 100% lokal · 0% panghuhusga",
    language: "Wika",
  },
  pl: {
    tagline: "STRESS ROOM", brandSub: "Bez filtra. Bez pamięci. Bez litości.", obliterated: "unicestwione", liveBadge: "Zawór bezpieczeństwa na żywo",
    heroLine1: "Wyrzuć", heroAll: "całą", heroLine2: "wściekłość i wyładuj się", heroLine3: "na kim chcesz.",
    heroSub: "Wpisz wściekłość, narzekanie, to czego nie możesz powiedzieć. Wybierz sposób zniszczenia. Patrz jak znika na zawsze.",
    ventLabel: "Wentyl",
    prompts: ["Co cię teraz zżera?","Komu chcesz nawrzucać?","Co dzisiaj próbowało ci zabrać?","Wypluj to, czego nie powiesz na głos.","Jaka myśl jest najgłośniejsza w głowie?"],
    placeholder: "DAWAJ. WIELKIMI LITERAMI JEŚLI TRZEBA. NIKT NIE CZYTA.",
    charCount: (n) => `${n} znaków czystej szczerości`, noSave: "Nic nie jest zapisywane.",
    chooseWeapon: "Wybierz broń",
    methods: { burn: ["SPAL","Podpal słowa"], explode: ["WYSADŹ","Rozsadź każdą literę"], shred: ["POSZARP","Na strzępy"], vortex: ["W NICOŚĆ","Wciągnij w otchłań"] },
    cta: "💥 UNICESTWIJ 💥",
    steps: [
      { n: "01", t: "Pisz na surowo", d: "Cokolwiek pali ci klatkę. Ortografia? Olej." },
      { n: "02", t: "Wybierz chaos", d: "Spal, wysadź, poszarp albo w nicość." },
      { n: "03", t: "Patrz jak ginie", d: "Zniknęło. Na zawsze. Bez śladu." },
    ],
    footer: "Stworzone na najgorsze dni. Stress Room · 100% lokalnie · 0% oceny",
    language: "Język",
  },
  uk: {
    tagline: "СТРЕС-КІМНАТА", brandSub: "Без фільтра. Без памʼяті. Без милості.", obliterated: "знищено", liveBadge: "Живий випускний клапан",
    heroLine1: "Випусти", heroAll: "всю", heroLine2: "лють і відірвися", heroLine3: "на кому захочеш.",
    heroSub: "Напиши лють, скаргу, те, чого не можеш сказати. Обери спосіб знищення. Дивись, як зникає назавжди.",
    ventLabel: "Вихід",
    prompts: ["Що тебе зараз гризе?","Кому хочеш висловити?","Що сьогодні намагалося забрати?","Виплюнь те, чого не скажеш вголос.","Яка думка найгучніша в голові?"],
    placeholder: "ДАВАЙ. КАПСОМ ЯКЩО ТРЕБА. НІХТО НЕ ЧИТАЄ.",
    charCount: (n) => `${n} символів чистої щирості`, noSave: "Нічого не зберігається.",
    chooseWeapon: "Обери зброю",
    methods: { burn: ["СПАЛИТИ","Підпали слова"], explode: ["ПІДІРВАТИ","Розірви кожну літеру"], shred: ["ПОДРІБНИТИ","На стрічки"], vortex: ["У ПОРОЖНЕЧУ","Засмоктати у безодню"] },
    cta: "💥 ЗНИЩИТИ 💥",
    steps: [
      { n: "01", t: "Пиши сирим", d: "Все, що пече груди. Орфографія? Байдуже." },
      { n: "02", t: "Обери хаос", d: "Спали, підірви, подрібни або в порожнечу." },
      { n: "03", t: "Дивись, як гине", d: "Пішло. Назавжди. Без слідів." },
    ],
    footer: "Створено для найгірших днів. Стрес-кімната · 100% локально · 0% осуду",
    language: "Мова",
  },
  ms: {
    tagline: "BILIK TEKANAN", brandSub: "Tiada penapis. Tiada ingatan. Tiada belas kasihan.", obliterated: "dimusnahkan", liveBadge: "Injap pelepasan langsung",
    heroLine1: "Lepaskan", heroAll: "semua", heroLine2: "kemarahan dan luahkan", heroLine3: "kepada sesiapa yang kamu mahu.",
    heroSub: "Taip kemarahan, rungutan, perkara yang tidak boleh dikatakan. Pilih cara memusnahkannya. Saksikan ia hilang selama-lamanya.",
    ventLabel: "Tempat Luah",
    prompts: ["Apa yang menggerogoti kamu sekarang?","Siapa yang kamu mahu marahi?","Apa yang hari ini cuba ambil?","Luahkan apa yang tak boleh disebut.","Fikiran mana paling kuat di kepala?"],
    placeholder: "GO. HURUF BESAR JIKA PERLU. TIADA SIAPA BACA.",
    charCount: (n) => `${n} aksara kejujuran tulen`, noSave: "Tiada apa disimpan.",
    chooseWeapon: "Pilih senjata kamu",
    methods: { burn: ["BAKAR","Nyalakan perkataan"], explode: ["LETUPKAN","Pecahkan setiap huruf"], shred: ["KOYAKKAN","Jadi reben"], vortex: ["KE KEKOSONGAN","Sedut ke jurang"] },
    cta: "💥 MUSNAHKAN 💥",
    steps: [
      { n: "01", t: "Taip mentah", d: "Apa pun yang membakar dada. Ejaan? Lantak." },
      { n: "02", t: "Pilih kekacauan", d: "Bakar, letupkan, koyak atau ke kekosongan." },
      { n: "03", t: "Lihat ia mati", d: "Hilang. Selamanya. Tiada bukti." },
    ],
    footer: "Dibina untuk hari terburuk. Bilik Tekanan · 100% tempatan · 0% menghakimi",
    language: "Bahasa",
  },
  fa: {
    tagline: "اتاق استرس", brandSub: "بدون فیلتر. بدون حافظه. بدون رحم.", obliterated: "نابود شد", liveBadge: "شیر تخلیه زنده",
    heroLine1: "بیرون بریز", heroAll: "تمام", heroLine2: "خشم و خودت را خالی کن", heroLine3: "روی هر کسی که می‌خواهی.",
    heroSub: "خشم، گله، چیزی که نمی‌توانی بگویی را بنویس. نحوه نابودی را انتخاب کن. ببین برای همیشه ناپدید می‌شود.",
    ventLabel: "تخلیه",
    prompts: ["الان چه چیزی تو را می‌خورد؟","به چه کسی می‌خواهی تشر بزنی؟","امروز چه چیزی را خواست بگیرد؟","چیزی که با صدای بلند نمی‌گویی را بیرون بریز.","بلندترین فکر در سرت چیست؟"],
    placeholder: "بنویس. اگر لازم است با حروف بزرگ. کسی نمی‌خواند.",
    charCount: (n) => `${n} کاراکتر صداقت ناب`, noSave: "هیچ‌چیز ذخیره نمی‌شود.",
    chooseWeapon: "سلاح خود را انتخاب کن",
    methods: { burn: ["بسوزان","کلمات را آتش بزن"], explode: ["منفجر کن","هر حرف را بترکان"], shred: ["پاره کن","به نوارها"], vortex: ["به پوچی","به ورطه بکش"] },
    cta: "💥 نابود کن 💥",
    steps: [
      { n: "۰۱", t: "خام بنویس", d: "هر چه سینه‌ات را می‌سوزاند. املا؟ بی‌خیال." },
      { n: "۰۲", t: "آشوب را انتخاب کن", d: "بسوزان، بترکان، پاره کن یا به پوچی." },
      { n: "۰۳", t: "مرگش را تماشا کن", d: "رفت. برای همیشه. بدون اثر." },
    ],
    footer: "برای بدترین روزها. اتاق استرس · ۱۰۰٪ محلی · ۰٪ قضاوت",
    language: "زبان",
  },
  th: {
    tagline: "ห้องระบายเครียด", brandSub: "ไม่มีฟิลเตอร์ ไม่มีความทรงจำ ไม่มีความเมตตา", obliterated: "ถูกทำลาย", liveBadge: "วาล์วระบายสด",
    heroLine1: "ปล่อย", heroAll: "ทุกความโกรธ", heroLine2: "ออกมาและระบาย", heroLine3: "ใส่ใครก็ได้ที่คุณต้องการ",
    heroSub: "พิมพ์ความโกรธ คำบ่น สิ่งที่พูดไม่ได้ เลือกวิธีทำลาย ดูมันหายไปตลอดกาล",
    ventLabel: "ที่ระบาย",
    prompts: ["อะไรกำลังกัดกินคุณตอนนี้?","อยากด่าใคร?","วันนี้พยายามเอาอะไรไปจากคุณ?","คายสิ่งที่พูดดังๆไม่ได้ออกมา","ความคิดที่ดังที่สุดในหัวคืออะไร?"],
    placeholder: "ลุย พิมพ์ตัวใหญ่ก็ได้ถ้าต้องการ ไม่มีใครอ่าน",
    charCount: (n) => `${n} ตัวอักษรของความจริงล้วนๆ`, noSave: "ไม่มีอะไรถูกบันทึก",
    chooseWeapon: "เลือกอาวุธของคุณ",
    methods: { burn: ["เผา","จุดไฟใส่คำพูด"], explode: ["ระเบิด","ระเบิดทุกตัวอักษร"], shred: ["ฉีก","เป็นริ้วๆ"], vortex: ["สู่ความว่างเปล่า","ดูดลงเหว"] },
    cta: "💥 ทำลายให้สิ้น 💥",
    steps: [
      { n: "01", t: "พิมพ์ดิบๆ", d: "อะไรก็ตามที่เผาอกอยู่ สะกดผิด? ไม่สนใจ" },
      { n: "02", t: "เลือกความวุ่นวาย", d: "เผา ระเบิด ฉีก หรือส่งสู่ความว่าง" },
      { n: "03", t: "ดูมันตาย", d: "หายไป ตลอดกาล ไม่มีหลักฐาน" },
    ],
    footer: "สร้างเพื่อวันที่แย่ที่สุด ห้องระบายเครียด · 100% ในเครื่อง · 0% ตัดสิน",
    language: "ภาษา",
  },
  nl: {
    tagline: "STRESS ROOM", brandSub: "Geen filter. Geen geheugen. Geen genade.", obliterated: "vernietigd", liveBadge: "Live uitlaatklep",
    heroLine1: "Gooi", heroAll: "al", heroLine2: "je woede eruit", heroLine3: "tegen wie je maar wilt.",
    heroSub: "Schrijf de woede, het gefrustreer,\nwat je niet kunt zeggen.\nKies hoe je het vernietigt.\nZie het voorgoed verdwijnen.",
    ventLabel: "De Uitbarsting",
    prompts: ["Wat vreet er nu aan je?","Wie wil je eens flink de waarheid zeggen?","Wat probeerde je vandaag af te pakken?","Spuug uit wat je niet hardop durft te zeggen.","Wat is de luidste gedachte in je hoofd?"],
    placeholder: "GA. ALLES IN HOOFDLETTERS ALS HET MOET. NIEMAND LEEST HET.",
    charCount: (n) => `${n} tekens pure eerlijkheid`, noSave: "Er wordt niets bewaard. Nooit.",
    chooseWeapon: "Kies je wapen",
    methods: { burn: ["VERBRAND","Steek de woorden in brand"], explode: ["LAAT ONTPLOFFEN","Elke letter tot ontploffing"], shred: ["VERSNIPPER","In dunne reepjes"], vortex: ["DE LEEGTE IN","Opgezogen in de afgrond"] },
    cta: "💥 VERNIETIG ALLES 💥",
    steps: [
      { n: "01", t: "Schrijf het rauw", d: "Wat in je borst brandt. Spelling? Boeit niet." },
      { n: "02", t: "Kies de chaos", d: "Verbrand, laat ontploffen, versnipper of de leegte in." },
      { n: "03", t: "Zie het sterven", d: "Weg. Voorgoed. Geen spoor." },
    ],
    footer: "Gemaakt voor de slechtste dagen. Stress Room · 100% lokaal · 0% oordeel",
    language: "Taal",
  },
  ro: {
    tagline: "STRESS ROOM", brandSub: "Fără filtru. Fără memorie. Fără milă.", obliterated: "distruse", liveBadge: "Supapă de defulare live",
    heroLine1: "Scoate", heroAll: "toată", heroLine2: "furia și descarcă-te", heroLine3: "pe cine vrei tu.",
    heroSub: "Scrie furia, defularea,\nce nu poți spune.\nAlege cum să o distrugi.\nPrivește-o dispărând pentru totdeauna.",
    ventLabel: "Defularea",
    prompts: ["Ce te roade acum?","Cui vrei să-i spui verde în față?","Ce a încercat să-ți ia azi?","Scoate ce nu îndrăznești să spui cu voce tare.","Care e cel mai puternic gând din capul tău?"],
    placeholder: "HAI. TOT CU MAJUSCULE DACĂ TREBUIE. NIMENI NU CITEȘTE.",
    charCount: (n) => `${n} caractere de sinceritate pură`, noSave: "Nu se salvează nimic. Niciodată.",
    chooseWeapon: "Alege-ți arma",
    methods: { burn: ["ARDE","Dă foc cuvintelor"], explode: ["FĂ-L SĂ EXPLODEZE","Detonează fiecare literă"], shred: ["TOCĂ","În fâșii subțiri"], vortex: ["ÎN NEANT","Absorbit în abis"] },
    cta: "💥 ANIHILEAZĂ TOT 💥",
    steps: [
      { n: "01", t: "Scrie crud", d: "Ce îți arde pieptul. Ortografie? Cui îi pasă." },
      { n: "02", t: "Alege haosul", d: "Arde, explodează, tocă sau trimite în neant." },
      { n: "03", t: "Privește-l murind", d: "Dispărut. Pentru totdeauna. Fără urmă." },
    ],
    footer: "Făcut pentru zilele cele mai grele. Stress Room · 100% local · 0% judecată",
    language: "Limbă",
  },
};

export const getTranslation = (code: LangCode): Translation => T[code] ?? T.en;

// Intensity label per language (fallback to English)
const INTENSITY_LABEL: Partial<Record<LangCode, string>> = {
  en: "Intensity", it: "Intensità", es: "Intensidad", fr: "Intensité", pt: "Intensidade",
  de: "Intensität", ru: "Интенсивность", uk: "Інтенсивність", pl: "Intensywność",
  tr: "Yoğunluk", id: "Intensitas", ms: "Keamatan", tl: "Tindi",
  vi: "Cường độ", ko: "강도", ja: "強度", zh: "强度", yue: "強度",
  ar: "الشدة", fa: "شدت", ur: "شدت",
  hi: "तीव्रता", bn: "তীব্রতা", mr: "तीव्रता", te: "తీవ్రత", ta: "தீவிரம்",
  th: "ความเข้ม", sw: "Ukali", nl: "Intensiteit", ro: "Intensitate",
};

const INTENSITY_HINTS: Partial<Record<LangCode, [string, string]>> = {
  en: ["whisper", "obliteration"],
  it: ["sussurro", "annientamento"],
  es: ["susurro", "aniquilación"],
  fr: ["murmure", "anéantissement"],
  pt: ["sussurro", "aniquilação"],
  de: ["Flüstern", "Auslöschung"],
  ru: ["шёпот", "уничтожение"],
  uk: ["шепіт", "знищення"],
  pl: ["szept", "unicestwienie"],
  tr: ["fısıltı", "yok oluş"],
  id: ["bisikan", "kemusnahan"],
  ms: ["bisikan", "kemusnahan"],
  tl: ["bulong", "paglipol"],
  vi: ["thì thầm", "hủy diệt"],
  ko: ["속삭임", "소멸"],
  ja: ["ささやき", "抹消"],
  zh: ["低语", "毁灭"],
  yue: ["細聲", "毀滅"],
  ar: ["همس", "إبادة"],
  fa: ["زمزمه", "نابودی"],
  ur: ["سرگوشی", "تباہی"],
  hi: ["फुसफुसाहट", "विनाश"],
  bn: ["ফিসফিস", "ধ্বংস"],
  mr: ["कुजबुज", "विनाश"],
  te: ["గుసగుస", "నాశనం"],
  ta: ["கிசுகிசு", "அழிவு"],
  th: ["กระซิบ", "ทำลายล้าง"],
  nl: ["fluistering", "vernietiging"],
  ro: ["șoaptă", "anihilare"],
  sw: ["nong'ono", "maangamizi"],
};

export const getIntensityLabel = (code: LangCode) =>
  INTENSITY_LABEL[code] ?? INTENSITY_LABEL.en!;

export const getIntensityHint = (code: LangCode): [string, string] =>
  INTENSITY_HINTS[code] ?? INTENSITY_HINTS.en!;

export interface ProfileText {
  title: string;
  trial: string;
  active: string;
  expired: string;
  days: string;
  manage: string;
  subscribe: string;
  signOut: string;
  admin: string;
  close: string;
  portalError: string;
}

// Profile panel labels per language (fallback to English)
const PROFILE_TEXT: Partial<Record<LangCode, ProfileText>> = {
  en: { title: "Profile", trial: "Free trial", active: "Subscription active", expired: "Trial ended", days: "days left", manage: "Manage subscription", subscribe: "Subscribe · €10.90/yr", signOut: "Sign out", admin: "Admin area", close: "Close", portalError: "Cannot open the billing portal" },
  it: { title: "Profilo", trial: "Prova gratuita", active: "Abbonamento attivo", expired: "Prova scaduta", days: "giorni rimanenti", manage: "Gestisci abbonamento", subscribe: "Abbonati · €10,90/anno", signOut: "Esci", admin: "Area admin", close: "Chiudi", portalError: "Impossibile aprire il portale" },
  es: { title: "Perfil", trial: "Prueba gratuita", active: "Suscripción activa", expired: "Prueba terminada", days: "días restantes", manage: "Gestionar suscripción", subscribe: "Suscribirse · 10,90 €/año", signOut: "Salir", admin: "Área admin", close: "Cerrar", portalError: "No se puede abrir el portal" },
  fr: { title: "Profil", trial: "Essai gratuit", active: "Abonnement actif", expired: "Essai terminé", days: "jours restants", manage: "Gérer l'abonnement", subscribe: "S'abonner · 10,90 €/an", signOut: "Déconnexion", admin: "Espace admin", close: "Fermer", portalError: "Impossible d'ouvrir le portail" },
  pt: { title: "Perfil", trial: "Teste gratuito", active: "Assinatura ativa", expired: "Teste encerrado", days: "dias restantes", manage: "Gerir assinatura", subscribe: "Subscrever · 10,90 €/ano", signOut: "Sair", admin: "Área admin", close: "Fechar", portalError: "Não foi possível abrir o portal" },
  de: { title: "Profil", trial: "Gratis-Test", active: "Abo aktiv", expired: "Test beendet", days: "Tage übrig", manage: "Abo verwalten", subscribe: "Abonnieren · 10,90 €/Jahr", signOut: "Abmelden", admin: "Admin-Bereich", close: "Schließen", portalError: "Portal kann nicht geöffnet werden" },
  ru: { title: "Профиль", trial: "Бесплатный период", active: "Подписка активна", expired: "Пробный период закончился", days: "дн. осталось", manage: "Управление подпиской", subscribe: "Подписаться · 10,90 €/год", signOut: "Выйти", admin: "Админ-панель", close: "Закрыть", portalError: "Не удалось открыть портал" },
  uk: { title: "Профіль", trial: "Безкоштовний період", active: "Підписка активна", expired: "Пробний період завершено", days: "дн. залишилось", manage: "Керування підпискою", subscribe: "Підписатися · 10,90 €/рік", signOut: "Вийти", admin: "Адмін-панель", close: "Закрити", portalError: "Не вдалося відкрити портал" },
  pl: { title: "Profil", trial: "Okres próbny", active: "Subskrypcja aktywna", expired: "Okres próbny minął", days: "dni pozostało", manage: "Zarządzaj subskrypcją", subscribe: "Zasubskrybuj · 10,90 €/rok", signOut: "Wyloguj", admin: "Panel admina", close: "Zamknij", portalError: "Nie udało się otworzyć portalu" },
  tr: { title: "Profil", trial: "Ücretsiz deneme", active: "Abonelik aktif", expired: "Deneme bitti", days: "gün kaldı", manage: "Aboneliği yönet", subscribe: "Abone ol · 10,90 €/yıl", signOut: "Çıkış", admin: "Yönetim alanı", close: "Kapat", portalError: "Portal açılamadı" },
  id: { title: "Profil", trial: "Uji coba gratis", active: "Langganan aktif", expired: "Masa uji coba selesai", days: "hari tersisa", manage: "Kelola langganan", subscribe: "Berlangganan · 10,90 €/th", signOut: "Keluar", admin: "Area admin", close: "Tutup", portalError: "Portal tidak dapat dibuka" },
  ms: { title: "Profil", trial: "Percubaan percuma", active: "Langganan aktif", expired: "Percubaan tamat", days: "hari lagi", manage: "Urus langganan", subscribe: "Langgan · 10,90 €/thn", signOut: "Log keluar", admin: "Kawasan admin", close: "Tutup", portalError: "Portal tidak dapat dibuka" },
  tl: { title: "Profile", trial: "Libreng subok", active: "Aktibo ang subscription", expired: "Tapos na ang subok", days: "araw ang natitira", manage: "Pamahalaan ang subscription", subscribe: "Mag-subscribe · €10.90/taon", signOut: "Mag-sign out", admin: "Admin area", close: "Isara", portalError: "Hindi mabuksan ang portal" },
  vi: { title: "Hồ sơ", trial: "Dùng thử miễn phí", active: "Đang hoạt động", expired: "Hết hạn dùng thử", days: "ngày còn lại", manage: "Quản lý gói", subscribe: "Đăng ký · 10,90 €/năm", signOut: "Đăng xuất", admin: "Khu quản trị", close: "Đóng", portalError: "Không mở được cổng" },
  ko: { title: "프로필", trial: "무료 체험", active: "구독 중", expired: "체험 종료", days: "일 남음", manage: "구독 관리", subscribe: "구독 · €10.90/년", signOut: "로그아웃", admin: "관리자 영역", close: "닫기", portalError: "포털을 열 수 없습니다" },
  ja: { title: "プロフィール", trial: "無料トライアル", active: "契約中", expired: "トライアル終了", days: "日残り", manage: "契約を管理", subscribe: "登録 · €10.90/年", signOut: "ログアウト", admin: "管理画面", close: "閉じる", portalError: "ポータルを開けません" },
  zh: { title: "个人资料", trial: "免费试用", active: "订阅有效", expired: "试用已结束", days: "天剩余", manage: "管理订阅", subscribe: "订阅 · €10.90/年", signOut: "退出", admin: "管理区", close: "关闭", portalError: "无法打开门户" },
  yue: { title: "個人檔案", trial: "免費試用", active: "訂閱中", expired: "試用已結束", days: "日剩餘", manage: "管理訂閱", subscribe: "訂閱 · €10.90/年", signOut: "退出", admin: "管理區", close: "關閉", portalError: "無法開啟門戶" },
  ar: { title: "الملف الشخصي", trial: "تجربة مجانية", active: "الاشتراك نشط", expired: "انتهت التجربة", days: "يوم متبقٍ", manage: "إدارة الاشتراك", subscribe: "اشترك · 10.90 €/سنة", signOut: "تسجيل الخروج", admin: "لوحة الإدارة", close: "إغلاق", portalError: "تعذّر فتح البوابة" },
  fa: { title: "پروفایل", trial: "آزمایش رایگان", active: "اشتراک فعال", expired: "آزمایش تمام شد", days: "روز باقی‌مانده", manage: "مدیریت اشتراک", subscribe: "اشتراک · 10.90 €/سال", signOut: "خروج", admin: "بخش مدیریت", close: "بستن", portalError: "درگاه باز نشد" },
  ur: { title: "پروفائل", trial: "مفت آزمائش", active: "رکنیت فعال", expired: "آزمائش ختم", days: "دن باقی", manage: "رکنیت کا انتظام", subscribe: "رکنیت · €10.90/سال", signOut: "لاگ آؤٹ", admin: "ایڈمن علاقہ", close: "بند کریں", portalError: "پورٹل نہیں کھل سکا" },
  hi: { title: "प्रोफ़ाइल", trial: "मुफ़्त परीक्षण", active: "सदस्यता सक्रिय", expired: "परीक्षण समाप्त", days: "दिन शेष", manage: "सदस्यता प्रबंधन", subscribe: "सदस्यता लें · €10.90/वर्ष", signOut: "साइन आउट", admin: "एडमिन क्षेत्र", close: "बन्द करेन", portalError: "पोर्टल नहीं खुल सका" },
  bn: { title: "প্রোফাইল", trial: "বিনামূল্যে পরীক্ষা", active: "সদস্যতা সক্রিয়", expired: "পরীক্ষা শেষ", days: "দিন বাকি", manage: "সদস্যতা পরিচালনা", subscribe: "সদস্য নিন · €10.90/বছর", signOut: "লগ আউট", admin: "অ্যাডমিন এলাকা", close: "বন্ধ করুন", portalError: "পোর্টাল খোলয় যায়নি" },
  mr: { title: "प्रोफाइल", trial: "मोफत चाचणी", active: "सदस्यता सक्रिय", expired: "चाचणी संपली", days: "दिवस शिल्लक", manage: "सदस्यता व्यवस्थापन", subscribe: "सदस्य व्हा · €10.90/वर्ष", signOut: "साइन आउट", admin: "प्रशासन क्षेत्र", close: "बन्द करा", portalError: "पोर्टल उघडता आले नाही" },
  te: { title: "ప్రొఫైల్", trial: "ఉచిత పరీక్ష", active: "సభ్యత్వం నడకలో", expired: "పరీక్ష ముగిసిన్ది", days: "రోజులు మిగిలాయ్", manage: "సభ్యత్వం నర్యవహణ", subscribe: "సభ్యత్వం · €10.90/సంవత్సరం", signOut: "సైన్ అవుట్", admin: "అడ్మిన్ ప్రాంతం", close: "మూసేయి", portalError: "పోర్ర্টు తరవలెపోయడల్ల" },
  ta: { title: "சுயவரவரம்", trial: "இலவச சோதனை", active: "சந்தா செயலில்", expired: "சோதனை முகிந்தது", days: "னாட்கள் மீதம்", manage: "சந்தாவை நிர்வகி", subscribe: "சந்தா · €10.90/ஆண்டு", signOut: "வெளியேறு", admin: "நிர்வாக பகுதி", close: "மூடு", portalError: "போர்டல் திரக்க முடியவில்லை" },
  th: { title: "โปรไฟล์", trial: "ทดลองใช้ฟรี", active: "สมาชิกอยู่", expired: "หมดช่วงทดลอง", days: "วันเหลือ", manage: "จัดการสมาชิก", subscribe: "สมัคร · €10.90/ปี", signOut: "ออกจากระบบ", admin: "พื้ททีผู้ดู้แล", close: "ปิด", portalError: "เปิดพอร์ทัลไมได" },
  sw: { title: "Wasifu", trial: "Jaribio la bure", active: "Usajili hai", expired: "Jaribio limeisha", days: "siku zimebaki", manage: "Simamia usajili", subscribe: "Jisajili · €10.90/mwaka", signOut: "Toka", admin: "Eneo la msimamizi", close: "Funga", portalError: "Haikuweza kufungua lango" },
  nl: { title: "Profiel", trial: "Gratis proefperiode", active: "Abonnement actief", expired: "Proefperiode voorbij", days: "dagen over", manage: "Abonnement beheren", subscribe: "Abonneren · € 10,90/jaar", signOut: "Uitloggen", admin: "Beheer", close: "Sluiten", portalError: "Portaal kan niet worden geopend" },
  ro: { title: "Profil", trial: "Probă gratuită", active: "Abonament activ", expired: "Proba s-a încheiat", days: "zile rămase", manage: "Gestionează abonamentul", subscribe: "Abonează-te · 10,90 €/an", signOut: "Deconectare", admin: "Zonă admin", close: "Închide", portalError: "Portalul nu poate fi deschis" },
};

export const getProfileText = (code: LangCode): ProfileText =>
  PROFILE_TEXT[code] ?? PROFILE_TEXT.en!;

const LANG_ALIASES: Record<string, LangCode> = {
  yue: "yue", "zh-hk": "yue", "zh-mo": "yue", "zh-yue": "yue",
  "zh-tw": "zh", "zh-hant": "zh", "zh-cn": "zh", "zh-hans": "zh", "zh-sg": "zh",
  "pt-br": "pt", "pt-pt": "pt",
  fil: "tl", "fil-ph": "tl", tgl: "tl",
  in: "id", iw: "en", ji: "en",
  fas: "fa", per: "fa", prs: "fa", dar: "fa",
  nb: "en", nn: "en",
  "es-419": "es", "es-mx": "es", "es-us": "es",
};

/** Detect the best matching app language from the device/browser locale. */
export const detectDeviceLang = (): LangCode => {
  if (typeof navigator === "undefined") return "en";
  const raw = (navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language]) as string[];
  for (const l of raw) {
    if (!l) continue;
    const lower = l.toLowerCase();
    if (LANG_ALIASES[lower]) return LANG_ALIASES[lower];
    const base = lower.split("-")[0];
    if (LANG_ALIASES[base]) return LANG_ALIASES[base];
    const match = LANGUAGES.find((x) => x.code === base);
    if (match) return match.code;
  }
  return "en";
};

export const STORED_LANG_KEY = "sr_lang";

/** Stored language if the user already picked one, otherwise device language (first install). */
export const resolveInitialLang = (): LangCode => {
  try {
    const stored = localStorage.getItem(STORED_LANG_KEY) as LangCode | null;
    if (stored && LANGUAGES.some((l) => l.code === stored)) return stored;
  } catch {}
  return detectDeviceLang();
};
