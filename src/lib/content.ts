export type Discipline = "video" | "graphics" | "ai";

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  discipline: Discipline;
  kind: string;
  kindLabel: string;
  summary: string;
  problem: string;
  made: string;
  role: string;
  demo?:
  | { label: string; to: "/ai"; hash?: "miz" | "barg" }
  | { label: string; to: "/atlas/$slug"; slug: "shahnameh" | "quran" | "yazd" };
};

export const disciplineLabel: Record<Discipline, string> = {
  video: "ویدیو",
  graphics: "گرافیک",
  ai: "هوش مصنوعی",
};

const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function faNum(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => faDigits[Number(digit)] ?? digit);
}

export const projects: Project[] = [
  {
    slug: "kaghaz",
    title: "هویت متحرک کافهٔ کاغذ",
    client: "کافهٔ کاغذ",
    year: "۱۴۰۴",
    discipline: "video",
    kind: "motion",
    kindLabel: "موشن‌گرافی",
    summary: "هشت ثانیه برای علامت. نه یک فیلم بلند که کسی تا آخر نبیند.",
    problem: "علامت روی لیوان آرام بود و در تصویر می‌لرزید. کافه علامت دوم نمی‌خواست.",
    made: "یک سیستم حرکت برای علامت، زیرنویس و پایان. سه قاب: استوری، سایت، تابلوی داخل سالن.",
    role: "طراحی حرکت و کارگردانی",
  },
  {
    slug: "khat",
    title: "عناوین نمایش خط",
    client: "تماشاخانهٔ خط",
    year: "۱۴۰۳",
    discipline: "video",
    kind: "motion",
    kindLabel: "موشن‌گرافی",
    summary: "سکانس آغاز، پیش از آنکه بازیگر وارد شود.",
    problem: "عنوان نمایش با پوستر قاطی بود. تماشاگر نمی‌دانست کی تمام شده و کی شروع.",
    made: "چهل ثانیه عنوان روی پس‌زمینهٔ کاغذ. نام‌ها با همان ریتم پوستر، فقط در زمان.",
    role: "طراحی عنوان",
  },
  {
    slug: "noh",
    title: "تیزر ساعت نُه",
    client: "ساعت نُه",
    year: "۱۴۰۴",
    discipline: "video",
    kind: "teaser",
    kindLabel: "تیزر و کلیپ",
    summary: "سی ثانیه. محصول دیده می‌شود، شعار نه.",
    problem: "تیزر قبلی ویژگی می‌شمرد. خریدار ویژگی نمی‌خواست؛ می‌خواست ساعت را روی مچ ببیند.",
    made: "یک نمای پیوسته از جعبه تا مچ، با یک برش. صدا: تیک، نه موسیقیِ آماده.",
    role: "کارگردانی و تدوین",
  },
  {
    slug: "aram",
    title: "کلیپ آب آرام",
    client: "آب آرام",
    year: "۱۴۰۳",
    discipline: "video",
    kind: "teaser",
    kindLabel: "تیزر و کلیپ",
    summary: "کمپین تابستان، بدون قطرهٔ درشت و بدون لبخندِ اجباری.",
    problem: "بازار آب معدنی شلوغ است. فریاد زدن بطری را خاص نمی‌کند.",
    made: "چهار کلیپ شش‌ثانیه‌ای برای فضای شهری و یک نسخهٔ سی‌ثانیه‌ای برای سایت.",
    role: "ایده، فیلم‌برداری، تدوین",
  },
  {
    slug: "karkhane",
    title: "کارخانهٔ خاموش",
    client: "بنیاد بافت",
    year: "۱۴۰۴",
    discipline: "video",
    kind: "documentary",
    kindLabel: "مستند",
    summary: "دوازده دقیقه دربارهٔ یک کارخانهٔ نساجی که هنوز سقف دارد و شیفت ندارد.",
    problem: "گزارش‌های قبلی یا نوستالژی بودند یا شکایت. هیچ‌کدام ساختمان را نشان نمی‌داد.",
    made: "مستند کوتاه مشاهده‌ای. مصاحبه کم، فضا زیاد. نام آدم‌ها با اجازه آمده است.",
    role: "کارگردانی",
  },
  {
    slug: "kuche",
    title: "یک کوچه",
    client: "نشر کویرک",
    year: "۱۴۰۲",
    discipline: "video",
    kind: "documentary",
    kindLabel: "مستند",
    summary: "هشت دقیقه با یک کوچه در یزد، از صبح تا وقتی سایه برمی‌گردد.",
    problem: "کتاب عکس کوچه منتشر شده بود و فیلم معرفی‌اش شبیه آگهی گردشگری شده بود.",
    made: "نسخهٔ ساکت. یک گوینده، چهار جمله. بقیه را کوچه می‌گوید.",
    role: "تدوین و صدا",
  },
  {
    slug: "hashiye",
    title: "هویت کتابفروشی حاشیه",
    client: "کتابفروشی حاشیه",
    year: "۱۴۰۴",
    discipline: "graphics",
    kind: "identity",
    kindLabel: "هویت",
    summary: "علامت، تابلو، رسید و نشانهٔ قفسه. یک خانواده، چهار سطح.",
    problem: "فروشگاه آنلاین و مغازه دو چهره داشتند. مشتری فکر می‌کرد دو جا است.",
    made: "هویت مینیمال با یک خطِ حاشیه که هم روی کتاب می‌نشیند هم در هدر سایت.",
    role: "هویت بصری",
  },
  {
    slug: "jome",
    title: "پوستر جمعه‌های کوتاه",
    client: "جمعه‌های کوتاه",
    year: "۱۴۰۳",
    discipline: "graphics",
    kind: "campaign",
    kindLabel: "کمپین",
    summary: "ده پوستر برای ده جمعه. هر کدام یک جمله و یک ساعت.",
    problem: "برنامهٔ سخنرانی‌ها در استوری گم می‌شد. مخاطب ساعت را اشتباه می‌آمد.",
    made: "سیستم پوستر ثابت: جمله بزرگ، ساعت در یک جا، نام مهمان کوچک. چاپ و دیجیتال از یک فایل.",
    role: "طراحی کمپین",
  },
  {
    slug: "bam",
    title: "بستهٔ چای بام",
    client: "چای بام",
    year: "۱۴۰۴",
    discipline: "graphics",
    kind: "print",
    kindLabel: "نشر و بسته",
    summary: "جعبه، برگهٔ دم‌کردن، و یک کارت که دستور را شلوغ نمی‌کند.",
    problem: "بسته‌بندی قبلی سه فونت و دو تصویر کوه داشت. محصول چای بود، نه سفرنامه.",
    made: "یک خانوادهٔ بسته برای سه محصول. رنگ از خودِ برگ. متن، چهار خط.",
    role: "بسته‌بندی",
  },
  {
    slug: "miz",
    title: "میز",
    client: "استودیو حرکت",
    year: "۱۴۰۴",
    discipline: "ai",
    kind: "game",
    kindLabel: "بازی",
    summary: "بازی کوتاه چیدن سه برگ روی میز. گربه هم یکی از خانه‌هاست.",
    problem: "نمونه‌ای لازم بود که نشان بدهد بازی برای ما هیاهو نیست؛ یک قاعدهٔ روشن است.",
    made: "یک نمونهٔ قابل‌بازی. چهار خانه، سه سند، یک گربه. بردن یعنی ترتیب درست.",
    role: "طراحی و ساخت نمونه",
    demo: { to: "/ai", hash: "miz", label: "بازی روی میز" },
  },
  {
    slug: "shahnameh",
    title: "اطلس شاهنامه",
    client: "طرح داخلی استودیو",
    year: "۱۴۰۴",
    discipline: "ai",
    kind: "atlas",
    kindLabel: "اطلس",
    summary: "چهره‌ها و نسبت‌ها، از اسطوره تا پایان کتاب، در یک صفحهٔ قابل‌جستجو.",
    problem: "شاهنامه برای خیلی‌ها یا شعرِ طولانی است یا اسم رستم. میان این دو، نقشه کم است.",
    made: "اطلس نمایشی: سه دوران، مدخل شخصیت، نسبت‌ها به صورت لینک نه تصویر خیالی.",
    role: "ساختار و رابط",
    demo: { to: "/atlas/$slug", slug: "shahnameh", label: "گشودن اطلس" },
  },
  {
    slug: "quran-atlas",
    title: "اطلس قرآن",
    client: "طرح داخلی استودیو",
    year: "۱۴۰۴",
    discipline: "ai",
    kind: "atlas",
    kindLabel: "اطلس",
    summary: "نمایهٔ ساختاری سوره‌ها. بدون نقل آیه، تا چیزی به‌اشتباه نوشته نشود.",
    problem: "اطلس متن مقدس اگر شتاب‌زده ساخته شود خطرناک است. اول باید مرزش روشن باشد.",
    made: "صفحهٔ تعاملی برای مرور شماره، نام، تعداد آیه و مکی یا مدنی بودن. متن آیه عمداً نیست.",
    role: "ساختار و رابط",
    demo: { to: "/atlas/$slug", slug: "quran", label: "گشودن اطلس" },
  },
  {
    slug: "yazd",
    title: "اطلس مشروطهٔ یزد",
    client: "طرح داخلی استودیو",
    year: "۱۴۰۴",
    discipline: "ai",
    kind: "atlas",
    kindLabel: "اطلس",
    summary: "دههٔ نخست مشروطه در یزد، به صورت خط زمان قابل‌فیلتر.",
    problem: "وقایع این دوره پراکنده‌اند: مالیات، انجمن، خشونت، شعر. خواننده رشته را گم می‌کند.",
    made: "اطلس نمایشی با چهار فصل. ارجاع پژوهشی جای سند رسمی را نگرفته است.",
    role: "پژوهش نمایشی و رابط",
    demo: { to: "/atlas/$slug", slug: "yazd", label: "گشودن اطلس" },
  },
  {
    slug: "barg",
    title: "برگ",
    client: "استودیو حرکت",
    year: "۱۴۰۴",
    discipline: "ai",
    kind: "software",
    kindLabel: "نرم‌افزار",
    summary: "یک صفحه از سه جمله ساخته می‌شود: موضوع، مخاطب، محدودیت.",
    problem: "جلسه‌ها با متن بلند شروع می‌شوند. صفحهٔ کار باید زودتر از صورتجلسه وجود داشته باشد.",
    made: "ابزار کوچک برگ. همان لحظه که جمله را عوض کنید، صفحه عوض می‌شود. مدل زبانی پشتش نیست.",
    role: "طراحی محصول",
    demo: { to: "/ai", hash: "barg", label: "ساختن یک برگ" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((item) => item.slug === slug);
}

export function byDiscipline(discipline: Discipline): Project[] {
  return projects.filter((item) => item.discipline === discipline);
}

export const cats = [
  {
    id: "desk",
    src: "/cats/desk.jpg",
    video: "/cats/desk.mp4",
    name: "خاکستری",
    place: "میز جلو",
    caption: "معمولاً بی‌حرکت است. تا وقتی فیلم لازم شود.",
  },
  {
    id: "cream",
    src: "/cats/cream.jpg",
    name: "کرم",
    place: "دیوار",
    caption: "برای قاب ثابت. حرکت این یکی ادعا است، واقعیت نه.",
  },
  {
    id: "black",
    src: "/cats/black.jpg",
    name: "سیاه",
    place: "نیمرخ",
    caption: "به هویت بصری می‌آید. به استوری کمتر.",
  },
  {
    id: "tabby",
    src: "/cats/tabby.jpg",
    video: "/cats/tabby.mp4",
    name: "راه‌راه",
    place: "کف",
    caption: "دو قدم برمی‌دارد و می‌ایستد. موشن همین است، اگر صادق باشد.",
  },
  {
    id: "point",
    src: "/cats/point.jpg",
    name: "پنجره",
    place: "نور",
    caption: "به بیرون نگاه می‌کند، نه به دوربین. قابل احترام است.",
  },
  {
    id: "ginger",
    src: "/cats/ginger.jpg",
    name: "زنجبیلی",
    place: "روی کاغذ",
    caption: "دلیل تأخیر بعضی فایل‌ها. در بازی میز هم همان نقش را دارد.",
  },
] as const;

export type Cat = (typeof cats)[number];
