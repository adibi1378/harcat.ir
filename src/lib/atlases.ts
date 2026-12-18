export type Era = "myth" | "hero" | "history";

export type Figure = {
  id: string;
  name: string;
  era: Era;
  role: string;
  summary: string;
  links: string[];
};

export const eraLabel: Record<Era, string> = {
  myth: "اسطوره",
  hero: "پهلوانی",
  history: "تاریخی",
};

export const figures: Figure[] = [
  {
    id: "keyumars",
    name: "کیومرث",
    era: "myth",
    role: "آغاز پادشاهی",
    summary: "در آغاز شاهنامه، نخستین کسی است که آیین شهریاری به او نسبت داده می‌شود. مدخل را کوتاه نگه داشته‌ایم؛ نسب‌نامه جای این صفحه نیست.",
    links: ["hushang"],
  },
  {
    id: "hushang",
    name: "هوشنگ",
    era: "myth",
    role: "آتش و آهن",
    summary: "جشن سده و کشف آتش در روایت فردوسی به دورهٔ او گره خورده است. از کیومرث می‌آید و به جمشید راه می‌دهد.",
    links: ["keyumars", "jamshid"],
  },
  {
    id: "jamshid",
    name: "جمشید",
    era: "myth",
    role: "فرّ و سقوط",
    summary: "نوروز، پیشه‌ها و شکوه با نام او آمده. بعد فرّ می‌رود و ضحاک بر تخت می‌نشیند. این خلاصه، شعر را عوض نمی‌کند.",
    links: ["hushang", "zahhak"],
  },
  {
    id: "zahhak",
    name: "ضحاک",
    era: "myth",
    role: "بیداد",
    summary: "هزار سال در روایت، و دو مار بر دوش. فریدون او را فرو می‌افکند. مدخل، قضاوت اخلاقی اضافه نکرده است.",
    links: ["jamshid", "fereydun"],
  },
  {
    id: "fereydun",
    name: "فریدون",
    era: "myth",
    role: "تقسیم جهان",
    summary: "ضحاک را می‌بندد و جهان را میان سه پسر بخش می‌کند. سهم ایرج، ایران است و آغاز یک خصومت طولانی.",
    links: ["zahhak", "iraj"],
  },
  {
    id: "iraj",
    name: "ایرج",
    era: "myth",
    role: "سهم ایران",
    summary: "کوچک‌ترین پسر فریدون. کشته شدنش در روایت، ریشهٔ کین میان ایران و توران است.",
    links: ["fereydun"],
  },
  {
    id: "zal",
    name: "زال",
    era: "hero",
    role: "زابل",
    summary: "پدر رستم و همسر رودابه. سپیدمویی‌اش در کودکی او را از سام جدا می‌کند و بعد به داستان برمی‌گرداند.",
    links: ["rudabeh", "rostam"],
  },
  {
    id: "rudabeh",
    name: "رودابه",
    era: "hero",
    role: "مادر رستم",
    summary: "دختر مهراب کابلی. پیوندش با زال، تولد رستم را ممکن می‌کند. در این اطلس بیشتر نسبت است تا وصف.",
    links: ["zal", "rostam"],
  },
  {
    id: "rostam",
    name: "رستم",
    era: "hero",
    role: "پهلوان زابل",
    summary: "محور بخش پهلوانی. دو نقطهٔ سنگین: جنگ با سهراب، و جنگ با اسفندیار. بقیهٔ عمرش در نسبت با شاهان می‌گذرد.",
    links: ["zal", "rudabeh", "tahmineh", "sohrab", "siavash", "kavus", "esfandiar"],
  },
  {
    id: "tahmineh",
    name: "تهمینه",
    era: "hero",
    role: "مادر سهراب",
    summary: "دختر شاه سمنگان. سهراب را بزرگ می‌کند و بازوبند رستم را به او می‌سپارد. دیدار بعد، دیر است.",
    links: ["rostam", "sohrab"],
  },
  {
    id: "sohrab",
    name: "سهراب",
    era: "hero",
    role: "پسر رستم",
    summary: "پدر را می‌جوید و به دست پدر کشته می‌شود، بی‌آنکه یکدیگر را به وقت بشناسند. مدخل همین را نگه می‌دارد.",
    links: ["rostam", "tahmineh"],
  },
  {
    id: "siavash",
    name: "سیاوش",
    era: "hero",
    role: "در توران",
    summary: "از دربار کیکاووس به توران می‌رود. کشته شدنش به دستور افراسیاب، کین سیاوش را باز می‌کند.",
    links: ["kavus", "afrasiab", "rostam"],
  },
  {
    id: "kavus",
    name: "کیکاووس",
    era: "hero",
    role: "شاه",
    summary: "شاه پرتوقع بخش پهلوانی. رستم بارها او را از تصمیم بد درمی‌آورد. سیاوش پسر اوست.",
    links: ["rostam", "siavash"],
  },
  {
    id: "afrasiab",
    name: "افراسیاب",
    era: "hero",
    role: "توران",
    summary: "شاه توران و طرف مقابل ایران در بخش بزرگی از حماسه. مرگ سیاوش به او بسته است.",
    links: ["siavash"],
  },
  {
    id: "esfandiar",
    name: "اسفندیار",
    era: "hero",
    role: "رویین‌تن",
    summary: "شاهزادهٔ دین‌دار که به جنگ رستم فرستاده می‌شود. رویین‌تنی‌اش یک راه باز دارد. نتیجه برای هر دو سنگین است.",
    links: ["rostam"],
  },
  {
    id: "iskandar",
    name: "اسکندر",
    era: "history",
    role: "بخش تاریخی",
    summary: "در شاهنامه، اسکندر هم فاتح است هم در بافت قصه‌های ایرانی بازنویسی شده. این مدخل تاریخ دانشگاهی نیست.",
    links: ["ardeshir"],
  },
  {
    id: "ardeshir",
    name: "اردشیر بابکان",
    era: "history",
    role: "آغاز ساسانی",
    summary: "بنیان‌گذار ساسانیان در روایت پایان کتاب. از این‌جا حماسه به تاریخِ نزدیک‌تر تکیه می‌کند.",
    links: ["iskandar", "anushirvan"],
  },
  {
    id: "anushirvan",
    name: "انوشیروان",
    era: "history",
    role: "داد",
    summary: "خسرو اول. در سنت ایرانی به داد شهرت دارد. اطلس این شهرت را تکرار می‌کند و سند تازه نمی‌سازد.",
    links: ["ardeshir", "yazdgerd"],
  },
  {
    id: "yazdgerd",
    name: "یزدگرد",
    era: "history",
    role: "پایان کتاب",
    summary: "یزدگرد سوم، آخرین پادشاه ساسانی در روایت فردوسی. شاهنامه با فروپاشی این دوره بسته می‌شود.",
    links: ["anushirvan"],
  },
];

export type Surah = {
  id: string;
  n: number;
  name: string;
  ayah: number;
  place: "makki" | "madani";
  placeNote?: string;
  about: string;
};

export const surahs: Surah[] = [
  { id: "fatiha", n: 1, name: "فاتحه", ayah: 7, place: "makki", placeNote: "قول رایج", about: "سورهٔ گشایش. کوتاه، و در نماز هر روز خوانده می‌شود." },
  { id: "baqara", n: 2, name: "بقره", ayah: 286, place: "madani", about: "بلندترین سوره. مدنی است و موضوع‌هایش گسترده." },
  { id: "imran", n: 3, name: "آل عمران", ayah: 200, place: "madani", about: "سورهٔ مدنی. در ترتیب مصحف پس از بقره آمده است." },
  { id: "nisa", n: 4, name: "نساء", ayah: 176, place: "madani", about: "سورهٔ مدنی. نامش به احکام و نسبت‌های خانوادگی اشاره دارد." },
  { id: "maida", n: 5, name: "مائده", ayah: 120, place: "madani", about: "از سوره‌های مدنیِ متأخر در ترتیب نزول، بنابر اقوال رایج." },
  { id: "anam", n: 6, name: "انعام", ayah: 165, place: "makki", about: "سورهٔ مکی. در مصحف پس از مائده نشسته، ولی از نظر نزول مکی دانسته می‌شود." },
  { id: "araf", n: 7, name: "اعراف", ayah: 206, place: "makki", about: "از سوره‌های بلند مکی. نامش از اعراف آمده است." },
  { id: "yusuf", n: 12, name: "یوسف", ayah: 111, place: "makki", about: "روایت یوسف. یکی از یکدست‌ترین سوره‌ها از نظر داستان." },
  { id: "isra", n: 17, name: "اسراء", ayah: 111, place: "makki", about: "سورهٔ مکی. با یاد معراج آغاز می‌شود." },
  { id: "kahf", n: 18, name: "کهف", ayah: 110, place: "makki", about: "سورهٔ مکی. چند داستان در آن کنار هم آمده‌اند، از جمله اصحاب کهف." },
  { id: "maryam", n: 19, name: "مریم", ayah: 98, place: "makki", about: "سورهٔ مکی. مریم و عیسی در آن جایگاه روشن دارند." },
  { id: "taha", n: 20, name: "طه", ayah: 135, place: "makki", about: "سورهٔ مکی. بخش مهمی از آن روایت موسی است." },
  { id: "nur", n: 24, name: "نور", ayah: 64, place: "madani", about: "سورهٔ مدنی. نامش از آیهٔ نور گرفته شده است." },
  { id: "yasin", n: 36, name: "یس", ayah: 83, place: "makki", about: "سورهٔ مکی. در فرهنگ عمومی فارسی بسیار خوانده می‌شود." },
  { id: "fath", n: 48, name: "فتح", ayah: 29, place: "madani", about: "سورهٔ مدنی و کوتاه‌تر از سوره‌های آغاز مصحف." },
  { id: "hujurat", n: 49, name: "حجرات", ayah: 18, place: "madani", about: "سورهٔ مدنی. ادب اجتماعی در آن برجسته است." },
  { id: "rahman", n: 55, name: "الرحمن", ayah: 78, place: "makki", about: "سورهٔ رحمان. ترجیع معروفش ساختار سوره را نگه می‌دارد." },
  { id: "waqia", n: 56, name: "واقعه", ayah: 96, place: "makki", about: "سورهٔ مکی. از قیامت و دسته‌بندی مردم می‌گوید." },
  { id: "mulk", n: 67, name: "ملک", ayah: 30, place: "makki", about: "سورهٔ مکی. در فرهنگ شیعی اغلب شب‌ها خوانده می‌شود." },
  { id: "naba", n: 78, name: "نبأ", ayah: 40, place: "makki", about: "آغاز جزء عم. خبر بزرگ، محور آغاز سوره است." },
  { id: "duha", n: 93, name: "ضحی", ayah: 11, place: "makki", about: "سورهٔ کوتاه مکی." },
  { id: "sharh", n: 94, name: "شرح", ayah: 8, place: "makki", about: "سورهٔ کوتاه مکی، پس از ضحی." },
  { id: "kawthar", n: 108, name: "کوثر", ayah: 3, place: "makki", about: "کوتاه‌ترین سوره در شمار آیات." },
  { id: "nasr", n: 110, name: "نصر", ayah: 3, place: "madani", about: "سورهٔ کوتاه مدنی. از واپسین سوره‌ها در ترتیب نزول دانسته می‌شود." },
  { id: "ikhlas", n: 112, name: "اخلاص", ayah: 4, place: "makki", about: "چهار آیه دربارهٔ توحید. متن آیه در این نسخه نیامده است." },
  { id: "falaq", n: 113, name: "فلق", ayah: 5, place: "makki", about: "یکی از دو سورهٔ پایانی مصحف." },
  { id: "nas", n: 114, name: "ناس", ayah: 6, place: "makki", about: "آخرین سورهٔ مصحف در ترتیب رایج." },
];

export type YazdPhase = "before" | "after" | "assembly" | "pressure";

export const yazdPhaseLabel: Record<YazdPhase, string> = {
  before: "پیش از فرمان",
  after: "شکل‌گیری نهضت",
  assembly: "انجمن و مجلس",
  pressure: "فشار و خشونت",
};

export type YazdEvent = {
  id: string;
  phase: YazdPhase;
  title: string;
  body: string;
};

export const yazdEvents: YazdEvent[] = [
  {
    id: "governors",
    phase: "before",
    title: "حاکمان و مالیات اضافه",
    body: "در سال‌های پیش از فرمان مشروطه، حاکمان یزد با گرفتن مالیات اضافه بر مردم سخت می‌گرفتند. شکایت اغلب به بست‌نشینی و تحصن می‌رسید و حاکم بعدی روش دیگری برای همان فشار پیدا می‌کرد.",
  },
  {
    id: "famine",
    phase: "before",
    title: "قحطی، خشکسالی، وبا",
    body: "قحطی و خشکسالی و شیوع وبا بر فشار سیاسی سوار بود. این صفحه علت‌ها را یکی نمی‌کند؛ فقط کنار هم می‌گذارد تا خواننده ببیند بحران تک‌علتی روایت نشده است.",
  },
  {
    id: "minority",
    phase: "before",
    title: "فشار بر زرتشتیان",
    body: "زرتشتیان یزد در این دوره تاوان سنگینی می‌دادند. در نسخهٔ کامل اطلس، این مدخل باید با سند محلی و روایت خود جامعه دقیق شود، نه با یک جملهٔ کلی.",
  },
  {
    id: "decree",
    phase: "after",
    title: "پس از فرمان مشروطیت",
    body: "فرمان مشروطیت در مرداد ۱۲۸۵ امضا شد. پس از آن، مشروطه‌خواهی در یزد شکل گرفت. حاج محمدتقی مازار در این نهضت نقش برجسته‌ای داشت.",
  },
  {
    id: "zoroastrians",
    phase: "after",
    title: "زرتشتیان و مشروطه",
    body: "زرتشتیان یزد طرفدار مشروطه بودند. حاکمان اما عمدتاً همان چهره‌های پیشین ماندند و شهر به صرفِ فرمان آرام نشد.",
  },
  {
    id: "tax",
    phase: "assembly",
    title: "اعتراض به مالیات",
    body: "اعتراض عمومی مردم یزد به تصویب مالیات، از گره‌های این دهه است. اطلس آن را جدا از خشونت‌های بعدی نشان می‌دهد تا با آن‌ها یکی دیده نشود.",
  },
  {
    id: "anjoman",
    phase: "assembly",
    title: "انجمن ولایتی",
    body: "تشکیل انجمن ولایتی یزد، صورت محلیِ نهاد مشروطه بود. این مدخل وجود انجمن را ثبت می‌کند و صورتجلسه‌هایش را — که این‌جا نیستند — وعدهٔ نسخهٔ بعد می‌داند.",
  },
  {
    id: "majles",
    phase: "assembly",
    title: "نماینده در دورهٔ اول مجلس",
    body: "یزد برای دورهٔ اول مجلس شورای ملی نماینده تعیین کرد. نام و آرای دقیق باید از صورتمجلس بیاید؛ این نسخه فقط جای مدخل را نگه داشته است.",
  },
  {
    id: "deaths",
    phase: "pressure",
    title: "مازار و پرویز شاهجهان",
    body: "درگیری‌ها به کشته‌شدن حاج محمدتقی مازار و ترور پرویز شاهجهان، تاجر زرتشتی، انجامید. این دو واقعه را نباید در یک عنوانِ مبهم گم کرد.",
  },
  {
    id: "bandits",
    phase: "pressure",
    title: "محاصرهٔ دزدان فراغه‌ای",
    body: "یزد در همین دوره به دست گروهی که در پژوهش‌ها دزدان فراغه‌ای خوانده شده‌اند محاصره شد. جزئیات نظامی این مدخل ناقص است و باید ناقص بماند تا پر نشود از حدس.",
  },
  {
    id: "bakhtiari",
    phase: "pressure",
    title: "دورهٔ سران بختیاری",
    body: "در زمان حکومت سران بختیاری بر یزد، شهر به دست نظامیان بختیاری چپاول شد. این جمله از جمع‌بندی پژوهش‌های منتشرشده آمده، نه از یک خاطرهٔ شفاهی در استودیو.",
  },
  {
    id: "farrokhi",
    phase: "pressure",
    title: "فرخی یزدی",
    body: "توقیف فرخی یزدی و دوخته‌شدن دهان او از وقایع ثبت‌شدهٔ همین فضا است. شاعر را این‌جا به نماد تقلیل نداده‌ایم؛ فقط واقعه را در خط زمان گذاشته‌ایم.",
  },
];

export const atlasMeta = {
  shahnameh: {
    title: "اطلس شاهنامه",
    kicker: "از کیومرث تا یزدگرد",
    lede: "یک صفحه برای گم نشدن میان اسم‌ها. سه دوران، چند شخصیت، و نسبت‌هایی که با کلیک عوض می‌شوند. شعر فردوسی این‌جا بازنویسی نشده است.",
  },
  quran: {
    title: "اطلس قرآن",
    kicker: "نمایه، نه متن",
    lede: "این صفحه رابط یک اطلس است، نه قرآن و نه تفسیر. آیه نیاورده‌ایم تا جمله‌ای به‌اشتباه نقل نشود. نسخهٔ قابل‌نشر باید متن معتبر و بازبینی متخصص داشته باشد.",
  },
  yazd: {
    title: "اطلس مشروطهٔ یزد",
    kicker: "دههٔ نخست",
    lede: "انقلاب این‌جا یعنی مشروطه، همان‌طور که در پژوهش تاریخ یزد به کار رفته است. وقایع از جمع‌بندی مقالات منتشرشده آمده. این نسخه نمایشی است و جای پانویس را نمی‌گیرد.",
  },
} as const;

export type AtlasSlug = keyof typeof atlasMeta;

export function isAtlasSlug(value: string): value is AtlasSlug {
  return value === "shahnameh" || value === "quran" || value === "yazd";
}
