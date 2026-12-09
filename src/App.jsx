import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Droplets,
  ExternalLink, FlaskConical, Globe2, Leaf, Mail, Menu, MoveUpRight,
  Sprout, Waves, X
} from "lucide-react";
import WorkflowFriction from "./WorkflowFriction.jsx";

const JARVIS_URL = "https://variajarvis-preview.vercel.app";
const EMAIL = "mah.kzmi21@gmail.com";
const X_URL = "https://x.com/thevaria_studio";

const copy = {
  en: {
    nav: [["Studio", "#studio"], ["Solutions", "#solutions"], ["Product", "#product"], ["Portfolio", "#portfolio"], ["Case study", "#case-study"], ["Approach", "#approach"]],
    contact: "Start a conversation",
    solutionsKicker: "WHAT WE DO", solutionsTitleA: "Focused expertise.", solutionsTitleB: "Practical delivery.",
    solutionsIntro: "We combine agricultural context with data and software engineering. Every engagement starts with a defined problem, a realistic scope and clear acceptance criteria.",
    solutions: [
      ["01", "Agricultural data systems", "Turn fragmented agricultural and environmental data into structured, usable workflows.", ["Data pipelines and integration", "Dashboards and decision-support tools", "Data quality and feasibility reviews"]],
      ["02", "Applied AI & computer vision", "Evaluate where machine learning can help — then build and test a focused prototype.", ["Use-case and dataset assessment", "Model evaluation and prototyping", "Integration planning and technical review"]],
      ["03", "Digital product development", "Design and develop practical software around real agricultural operations.", ["Product discovery and requirements", "Web tools, APIs and prototypes", "Technical delivery with defined milestones"]]
    ],
    portfolioKicker: "OUR PROJECTS", portfolioTitleA: "One flagship product.", portfolioTitleB: "Two research directions.",
    portfolioIntro: "Our portfolio is deliberately focused. VariaJarvis is the active flagship product; VariaVision and VariaCarbon are research and development initiatives at earlier validation stages.",
    visionTitle: "VariaVision", visionSubtitle: "Crop Intelligence · Computer Vision",
    visionText: "An experimental computer-vision initiative exploring crop and weed detection in aerial agricultural imagery. The existing prototype is an internal technical asset, not a field-validated commercial system.",
    visionStatus: "EXPERIMENTAL PROTOTYPE · NOT FIELD-VALIDATED",
    carbonTitle: "VariaCarbon", carbonSubtitle: "Soil Intelligence · Soil Carbon",
    carbonText: "A research direction exploring soil organic carbon estimation and digital soil mapping using environmental and geospatial data. It is not currently offered as a commercial product or carbon-accounting service.",
    carbonStatus: "RESEARCH DIRECTION · FEASIBILITY TO BE ESTABLISHED",
    modelKicker: "HOW WE WORK WITH CLIENTS", modelTitleA: "Products that scale.", modelTitleB: "Projects that solve.",
    modelIntro: "Varia Studio is designed around a hybrid business model: subscription-based digital products alongside carefully scoped B2B research and technology engagements.",
    saasTitle: "01 / PRODUCT SUBSCRIPTIONS", saasText: "The current VariaJarvis v1 is a free web calculator. We are exploring subscription-based access for future expanded product capabilities, subject to user needs and validation.",
    b2bTitle: "02 / B2B ENGAGEMENTS", b2bText: "For organizations with a specific challenge, we offer scoped technical work with agreed deliverables, timelines and acceptance criteria.",
    engagementTypes: [["Data & Feasibility Sprint", "Assess the problem, available data, constraints and technical feasibility."], ["Applied Prototype Sprint", "Build a bounded proof of concept to test a specific workflow or technical assumption."], ["Technical Delivery Partnership", "Deliver agreed software and data-system components in defined milestones."]],
    modelNote: "We do not promise production readiness, field performance or measurable impact before the relevant evidence exists.",
    eyebrow: "INDEPENDENT AGRICULTURAL TECHNOLOGY STUDIO",
    heroA: "Science into",
    heroB: "working systems.",
    heroLead: "We build practical digital tools for agriculture — bringing scientific thinking, data and software together to make complex work clearer and more useful.",
    explore: "Explore VariaJarvis",
    ourApproach: "How we work",
    location: "FOUNDER-LED · FROM IRAN · FOR THE WORLD",
    signal: "A focused studio. A real problem. Useful technology.",
    introKicker: "THE STUDIO",
    introTitleA: "Grounded in science.",
    introTitleB: "Designed for practice.",
    introText: "Varia Studio is an independent, founder-led agricultural technology studio founded by Mahdieh Kazemi. We focus on the space between agricultural knowledge and practical digital tools — starting with irrigation.",
    principle1: "Start with a real workflow",
    principle2: "Make assumptions visible",
    principle3: "Build only what the evidence supports",
    productKicker: "01 / FLAGSHIP PRODUCT",
    productLabel: "FREE WEB TOOL",
    productTitle: "VariaJarvis",
    productSubtitle: "Drip irrigation runtime calculator",
    productText: "Turn a defined water target into a clear irrigation runtime. VariaJarvis calculates the gross water volume and run time for a drip-irrigated zone using emitter count, measured flow, application efficiency and the number of plants operating together.",
    productNote: "A practical calculation tool — not an autonomous irrigation adviser.",
    productInputs: ["Net water target per plant", "Emitters per plant & measured flow", "Application efficiency", "Plants running in one zone"],
    productOutputs: ["Gross water volume", "Total zone flow", "Runtime rounded up to a full minute"],
    openTool: "Open the free calculator",
    seeEvidence: "See the research reconstruction",
    caseKicker: "02 / RESEARCH NOTE",
    caseTitleA: "A calculation grounded",
    caseTitleB: "in published field research.",
    caseIntro: "We reconstructed an irrigation-runtime example using parameters reported in a peer-reviewed date-palm field study from King Faisal University, Saudi Arabia.",
    studyTag: "PUBLISHED-DATA CASE STUDY",
    studyPlace: "Hofuf, Saudi Arabia",
    studyCrop: "Khalas date palm · 13-year-old trees",
    studyPeriod: "2020–2021",
    sourceTitle: "Source configuration",
    sourceRows: [["Trees in experiment", "24"], ["Emitters per palm", "6"], ["Nominal emitter flow", "30 L/h"], ["Nominal flow per palm", "180 L/h"], ["Mean crop coefficient (Kc)", "0.95"], ["July reference ET (ETo)", "9.43 mm/day"], ["Mean target area", "25.52 m²/palm"]],
    calcTitle: "Reconstructed runtime",
    calcText: "Using ETc = Kc × ETo and the reported target area, the reconstructed net daily water target is 228.62 L per palm at 100% ETc. For this demonstration, application efficiency is explicitly assumed to be 100% because the paper does not provide a suitable measured value.",
    treatment: "Irrigation treatment",
    netTarget: "Net target / palm / day",
    runtime: "Calculated runtime",
    note50: "50% ETc",
    note75: "75% ETc",
    note100: "100% ETc",
    publishedTitle: "What the paper reports",
    publishedText: "Cumulative applied irrigation water over the study seasons was reported as follows. These are experimental treatment results — not savings produced by VariaJarvis.",
    waterApplied: "Cumulative applied water",
    limitationsTitle: "Evidence, with its limits.",
    limitations: [
      "The article reports field-study parameters, but does not publish raw daily time series or actual start/stop times for each irrigation event.",
      "We therefore cannot calculate software error against an observed runtime benchmark.",
      "The 100% application-efficiency value is an illustrative assumption, not a measured result from the paper.",
      "The study concerns Khalas date palms in Hofuf — not Mazafati palms in Bam."
    ],
    caseConclusion: "What this case demonstrates: a transparent, independently reproducible conversion from a defined water target to a drip-system runtime. It does not establish water savings, yield gains or agronomic recommendation accuracy.",
    sourceLink: "Read the peer-reviewed paper",
    approachKicker: "03 / HOW WE WORK",
    approachTitleA: "Small steps.",
    approachTitleB: "Clear evidence.",
    approachText: "We keep the scope deliberate: understand the operational question, make the inputs explicit, then build and test the smallest useful solution.",
    steps: [["01", "Understand", "Define the user, workflow and decision that needs support."], ["02", "Ground", "Review the data, assumptions, constraints and scientific basis."], ["03", "Build", "Create a focused tool with transparent inputs and outputs."], ["04", "Validate", "Compare against independent calculations and real-world evidence where available."]],
    aboutKicker: "04 / THE FOUNDER",
    aboutTitleA: "Independent by design.",
    aboutTitleB: "Collaborative by nature.",
    aboutText: "Varia Studio is led by Mahdieh Kazemi, whose academic background is in soil resource management and land evaluation. The studio works with specialist collaborators when a project needs additional expertise. We value clear scope, honest limitations and technology that serves a real agricultural workflow.",
    contactKicker: "LET’S TALK",
    contactTitleA: "Have an agricultural",
    contactTitleB: "problem worth solving?",
    contactText: "Tell us about the workflow, the data you have and the outcome you need. We’ll start with a focused conversation.",
    emailLabel: "EMAIL",
    socialLabel: "FOLLOW THE STUDIO",
    footerLine: "Agricultural science · Data · Practical software",
    disclaimer: "VariaJarvis v1 is a drip irrigation runtime calculator. It does not determine crop water needs or issue irrigation prescriptions.",
    menu: "Open navigation",
    close: "Close navigation",
    scroll: "SCROLL TO EXPLORE"
  },
  fa: {
    nav: [["استودیو", "#studio"], ["راهکارها", "#solutions"], ["محصول", "#product"], ["پروژه‌ها", "#portfolio"], ["مطالعه موردی", "#case-study"], ["روش کار", "#approach"]],
    contact: "شروع گفتگو",
    solutionsKicker: "حوزه فعالیت ما", solutionsTitleA: "تخصص متمرکز.", solutionsTitleB: "اجرای کاربردی.",
    solutionsIntro: "ما زمینه کشاورزی را با مهندسی داده و نرم‌افزار پیوند می‌دهیم. هر همکاری با مسئله‌ای مشخص، دامنه‌ای واقع‌بینانه و معیارهای پذیرش روشن آغاز می‌شود.",
    solutions: [
      ["۰۱", "سامانه‌های داده کشاورزی", "داده‌های پراکنده کشاورزی و محیطی را به جریان‌های کاری ساختاریافته و قابل استفاده تبدیل می‌کنیم.", ["خطوط پردازش و یکپارچه‌سازی داده", "داشبورد و ابزارهای پشتیبان تصمیم", "ارزیابی کیفیت داده و امکان‌سنجی"]],
      ["۰۲", "هوش مصنوعی کاربردی و بینایی ماشین", "بررسی می‌کنیم یادگیری ماشین کجا مفید است؛ سپس نمونه‌ای متمرکز می‌سازیم و می‌سنجیم.", ["ارزیابی مسئله و مجموعه‌داده", "ارزیابی مدل و نمونه‌سازی", "بررسی فنی و برنامه‌ریزی یکپارچه‌سازی"]],
      ["۰۳", "توسعه محصولات دیجیتال", "نرم‌افزارهای کاربردی را بر اساس عملیات و نیازهای واقعی کشاورزی طراحی و توسعه می‌دهیم.", ["شناخت محصول و نیازمندی‌ها", "ابزارهای وب، API و نمونه اولیه", "تحویل فنی با نقاط عطف مشخص"]]
    ],
    portfolioKicker: "پروژه‌های ما", portfolioTitleA: "یک محصول پرچم‌دار.", portfolioTitleB: "دو مسیر پژوهش و توسعه.",
    portfolioIntro: "سبد پروژه‌های ما آگاهانه متمرکز است. واریا جرویس محصول پرچم‌دار و فعال ماست؛ واریا ویژن و واریا کربن ابتکارهای پژوهش و توسعه در مراحل ابتدایی‌تر اعتبارسنجی‌اند.",
    visionTitle: "VariaVision", visionSubtitle: "هوشمندی محصول · بینایی ماشین",
    visionText: "ابتکاری آزمایشی در حوزه بینایی ماشین برای بررسی تشخیص محصول و علف هرز در تصاویر هوایی کشاورزی. نمونه فعلی یک دارایی فنی داخلی است و سامانه تجاری اعتبارسنجی‌شده در مزرعه محسوب نمی‌شود.",
    visionStatus: "نمونه اولیه آزمایشی · فاقد اعتبارسنجی میدانی",
    carbonTitle: "VariaCarbon", carbonSubtitle: "هوشمندی خاک · کربن آلی خاک",
    carbonText: "مسیر پژوهشی برای بررسی برآورد کربن آلی خاک و نقشه‌سازی دیجیتال خاک با استفاده از داده‌های محیطی و مکانی. این پروژه در حال حاضر محصول تجاری یا خدمت حسابداری کربن نیست.",
    carbonStatus: "مسیر پژوهشی · نیازمند امکان‌سنجی",
    modelKicker: "مدل همکاری با مشتریان", modelTitleA: "محصولاتی برای توسعه‌پذیری.", modelTitleB: "پروژه‌هایی برای حل مسئله.",
    modelIntro: "مدل کسب‌وکار واریا استودیو بر پایه ساختاری ترکیبی طراحی شده است: محصولات دیجیتال اشتراکی در کنار همکاری‌های تخصصی و دارای دامنه مشخص در حوزه فناوری و پژوهش برای سازمان‌ها.",
    saasTitle: "۰۱ / اشتراک محصولات", saasText: "نسخه فعلی VariaJarvis یک محاسبه‌گر رایگان تحت وب است. توسعه قابلیت‌های پیشرفته‌تر و دسترسی اشتراکی به آن، پس از بررسی نیاز کاربران و اعتبارسنجی انجام خواهد شد.",
    b2bTitle: "۰۲ / همکاری سازمانی", b2bText: "برای سازمان‌هایی که مسئله مشخصی دارند، خدمات فنی با خروجی، زمان‌بندی و معیار پذیرش توافق‌شده تعریف می‌کنیم.",
    engagementTypes: [["ارزیابی داده و امکان‌سنجی", "بررسی مسئله، داده‌های موجود، محدودیت‌ها و امکان‌پذیری فنی."], ["نمونه‌سازی کاربردی", "ساخت نمونه اولیه محدود برای آزمودن یک جریان کار یا فرضیه فنی مشخص."], ["همکاری در تحویل فنی", "تحویل اجزای توافق‌شده نرم‌افزار و سامانه داده در نقاط عطف مشخص."]],
    modelNote: "پیش از وجود شواهد مرتبط، آمادگی تولید، عملکرد میدانی یا اثر قابل اندازه‌گیری را تضمین نمی‌کنیم.",
    eyebrow: "استودیوی مستقل فناوری کشاورزی",
    heroA: "علم، به",
    heroB: "راهکارهای عملی.",
    heroLead: "ما ابزارهای دیجیتال کاربردی برای کشاورزی می‌سازیم؛ با پیوند دادن تفکر علمی، داده و نرم‌افزار برای ساده‌تر و مفیدتر کردن مسائل پیچیده.",
    explore: "آشنایی با واریا جرویس",
    ourApproach: "روش کار ما",
    location: "بنیان‌گذارمحور · از ایران · برای جهان",
    signal: "استودیویی متمرکز. مسئله‌ای واقعی. فناوری کاربردی.",
    introKicker: "درباره استودیو",
    introTitleA: "ریشه در علم.",
    introTitleB: "طراحی‌شده برای عمل.",
    introText: "واریا استودیو یک استودیوی مستقل و بنیان‌گذارمحور در حوزه فناوری کشاورزی است که به بنیان‌گذاری مهدیه کاظمی شکل گرفته است. تمرکز ما بر فاصله میان دانش کشاورزی و ابزارهای دیجیتال کاربردی است؛ و نقطه شروعمان آبیاری است.",
    principle1: "شروع از یک جریان کار واقعی",
    principle2: "شفاف‌کردن فرض‌ها",
    principle3: "ساختن فقط بر پایه شواهد",
    productKicker: "۰۱ / محصول پرچم‌دار",
    productLabel: "ابزار رایگان تحت وب",
    productTitle: "VariaJarvis",
    productSubtitle: "محاسبه‌گر مدت آبیاری قطره‌ای",
    productText: "مقدار مشخص آب موردنیاز را به زمان روشن‌بودن سیستم آبیاری تبدیل کنید. واریا جرویس حجم ناخالص آب و مدت آبیاری یک زون را با توجه به تعداد قطره‌چکان، دبی اندازه‌گیری‌شده، راندمان کاربرد و تعداد گیاهان هم‌زمان محاسبه می‌کند.",
    productNote: "یک ابزار محاسباتی کاربردی؛ نه مشاور خودمختار آبیاری.",
    productInputs: ["هدف آب خالص برای هر گیاه", "تعداد قطره‌چکان و دبی اندازه‌گیری‌شده", "راندمان کاربرد", "تعداد گیاهان فعال در یک زون"],
    productOutputs: ["حجم ناخالص آب", "دبی کل زون", "مدت آبیاری با گرد کردن رو به بالا تا دقیقه کامل"],
    openTool: "بازکردن محاسبه‌گر رایگان",
    seeEvidence: "مشاهده بازسازی پژوهش",
    caseKicker: "۰۲ / یادداشت پژوهشی",
    caseTitleA: "محاسباتی بر پایه",
    caseTitleB: "پژوهش میدانی منتشرشده.",
    caseIntro: "یک نمونه محاسبه مدت آبیاری را با استفاده از پارامترهای گزارش‌شده در پژوهش داوری‌شده نخل خرما در دانشگاه ملک فیصل عربستان بازسازی کرده‌ایم.",
    studyTag: "مطالعه مبتنی بر داده منتشرشده",
    studyPlace: "احساء، عربستان سعودی",
    studyCrop: "نخل خرمای خَلاص · درختان ۱۳ ساله",
    studyPeriod: "۲۰۲۰ تا ۲۰۲۱",
    sourceTitle: "مشخصات سامانه در پژوهش",
    sourceRows: [["تعداد نخل در آزمایش", "۲۴"], ["قطره‌چکان هر نخل", "۶ عدد"], ["دبی اسمی هر قطره‌چکان", "۳۰ لیتر/ساعت"], ["دبی اسمی هر نخل", "۱۸۰ لیتر/ساعت"], ["میانگین ضریب گیاهی (Kc)", "۰٫۹۵"], ["تبخیر و تعرق مرجع ژوئیه", "۹٫۴۳ میلی‌متر/روز"], ["میانگین سطح هدف", "۲۵٫۵۲ مترمربع/نخل"]],
    calcTitle: "بازسازی زمان آبیاری",
    calcText: "با رابطه ETc = Kc × ETo و سطح هدف گزارش‌شده، آب خالص محاسبه‌شده در سطح ۱۰۰٪ ETc برابر ۲۲۸٫۶۲ لیتر به‌ازای هر نخل در روز است. در این مثال، راندمان کاربرد به‌صراحت ۱۰۰٪ فرض شده؛ زیرا مقاله مقدار اندازه‌گیری‌شده مناسبی برای این محاسبه ارائه نمی‌کند.",
    treatment: "تیمار آبیاری",
    netTarget: "آب خالص / نخل / روز",
    runtime: "زمان محاسبه‌شده",
    note50: "۵۰٪ ETc",
    note75: "۷۵٪ ETc",
    note100: "۱۰۰٪ ETc",
    publishedTitle: "آنچه مقاله گزارش می‌کند",
    publishedText: "حجم تجمعی آب آبیاری اعمال‌شده در دوره پژوهش به شکل زیر گزارش شده است. این اعداد نتایج تیمارهای آزمایشی‌اند، نه صرفه‌جویی ایجادشده توسط واریا جرویس.",
    waterApplied: "آب تجمعی اعمال‌شده",
    limitationsTitle: "شواهد، همراه با محدودیت‌ها.",
    limitations: [
      "مقاله پارامترهای آزمایش میدانی را گزارش می‌کند، اما سری زمانی خام روزانه یا زمان شروع و پایان هر نوبت آبیاری را منتشر نکرده است.",
      "بنابراین امکان محاسبه خطای نرم‌افزار در مقایسه با زمان واقعی ثبت‌شده وجود ندارد.",
      "راندمان کاربرد ۱۰۰٪ یک فرض نمایشی است و نتیجه اندازه‌گیری‌شده مقاله نیست.",
      "پژوهش درباره نخل خَلاص در احساء است، نه نخل مضافتی در بم."
    ],
    caseConclusion: "این مطالعه چه چیزی را نشان می‌دهد؟ تبدیل شفاف و بازتولیدپذیر یک هدف مشخص آب به زمان کارکرد سامانه قطره‌ای. این مطالعه صرفه‌جویی آب، افزایش عملکرد یا دقت توصیه‌های زراعی را اثبات نمی‌کند.",
    sourceLink: "مطالعه مقاله علمی داوری‌شده",
    approachKicker: "۰۳ / روش کار",
    approachTitleA: "گام‌های کوچک.",
    approachTitleB: "شواهد روشن.",
    approachText: "دامنه کار را آگاهانه محدود نگه می‌داریم: مسئله عملیاتی را می‌فهمیم، ورودی‌ها و فرض‌ها را شفاف می‌کنیم و سپس کوچک‌ترین راهکار مفید را می‌سازیم و می‌سنجیم.",
    steps: [["۰۱", "شناخت", "کاربر، جریان کار و تصمیمی را که نیاز به پشتیبانی دارد مشخص می‌کنیم."], ["۰۲", "اتکا به داده", "داده‌ها، فرض‌ها، محدودیت‌ها و مبنای علمی را بررسی می‌کنیم."], ["۰۳", "ساخت", "ابزاری متمرکز با ورودی‌ها و خروجی‌های شفاف توسعه می‌دهیم."], ["۰۴", "اعتبارسنجی", "در صورت وجود، نتیجه را با محاسبات مستقل و شواهد دنیای واقعی مقایسه می‌کنیم."]],
    aboutKicker: "۰۴ / بنیان‌گذار",
    aboutTitleA: "مستقل در ساختار.",
    aboutTitleB: "مشارکتی در اجرا.",
    aboutText: "واریا استودیو به رهبری مهدیه کاظمی فعالیت می‌کند؛ با پیشینه دانشگاهی در مدیریت منابع خاک، ارزیابی و تناسب اراضی. استودیو در پروژه‌هایی که به تخصص تکمیلی نیاز دارند با همکاران متخصص همکاری می‌کند. برای ما دامنه روشن، بیان صادقانه محدودیت‌ها و فناوری در خدمت جریان کار واقعی کشاورزی اهمیت دارد.",
    contactKicker: "در ارتباط باشیم",
    contactTitleA: "مسئله‌ای در کشاورزی",
    contactTitleB: "برای حل‌کردن دارید؟",
    contactText: "از جریان کار، داده‌های در دسترس و نتیجه‌ای که نیاز دارید برایمان بنویسید. گفتگو را با یک گفتگوی متمرکز آغاز می‌کنیم.",
    emailLabel: "ایمیل",
    socialLabel: "شبکه اجتماعی استودیو",
    footerLine: "علم کشاورزی · داده · نرم‌افزار کاربردی",
    disclaimer: "نسخه اول واریا جرویس، محاسبه‌گر مدت آبیاری قطره‌ای است. این ابزار نیاز آبی گیاه را تعیین نمی‌کند و توصیه آبیاری صادر نمی‌کند.",
    menu: "بازکردن منو",
    close: "بستن منو",
    scroll: "برای کاوش پیمایش کنید"
  }
};

function Brand() {
  return <a className="brand" href="#top" aria-label="Varia Studio">
    <span className="brand-symbol">V<span>.</span></span>
    <span className="brand-word">VARIA <i>STUDIO</i></span>
  </a>;
}

function Navbar({ t, lang, setLang }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <nav className="nav-shell" aria-label="Main navigation">
      <Brand />
      <div className="nav-links">{t.nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div>
      <div className="nav-actions">
        <button className="lang-toggle" onClick={() => setLang(lang === "en" ? "fa" : "en")} aria-label="Switch language">{lang === "en" ? "FA" : "EN"} <Globe2 size={14}/></button>
        <a className="nav-cta" href="#contact">{t.contact}<ArrowUpRight size={14}/></a>
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? t.close : t.menu} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    </nav>
    {open && <div className="mobile-nav">
      {t.nav.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={13}/></a>)}
      <button className="lang-toggle" onClick={() => {setLang(lang === "en" ? "fa" : "en");setOpen(false)}}>{lang === "en" ? "فارسی" : "English"} <Globe2 size={14}/></button>
    </div>}
  </header>;
}

function Hero({ t }) {
  return <section className="hero section-wrap" id="top">
    <div className="hero-copy reveal">
      <div className="eyebrow"><span className="live-dot"/>{t.eyebrow}</div>
      <h1>{t.heroA}<br/><em>{t.heroB}</em></h1>
      <p className="hero-lead">{t.heroLead}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#product">{t.explore}<ArrowUpRight size={16}/></a>
        <a className="button button-quiet" href="#approach">{t.ourApproach}<ArrowDown size={15}/></a>
      </div>
      <div className="hero-location"><span>{t.location}</span><span className="location-line"/></div>
    </div>
    <div className="hero-art reveal" aria-hidden="true">
      <div className="art-caption"><span>VARIA / AGRICULTURAL SYSTEMS</span><span>01 — 04</span></div>
      <div className="art-grid"/>
      <div className="field-orbit orbit-a"/><div className="field-orbit orbit-b"/><div className="field-orbit orbit-c"/>
      <div className="field-core"><span>V</span><small>SCIENCE → PRACTICE</small></div>
      <div className="field-node node-a"><Sprout/><span>AGRONOMY</span></div>
      <div className="field-node node-b"><Waves/><span>WATER</span></div>
      <div className="field-node node-c"><FlaskConical/><span>RESEARCH</span></div>
      <div className="field-node node-d"><Droplets/><span>IRRIGATION</span></div>
      <div className="art-foot"><span>FROM RESEARCH</span><i/><span>TO REAL WORKFLOWS</span></div>
    </div>
    <div className="hero-bottom"><span>{t.signal}</span><span>{t.scroll} ↓</span></div>
  </section>;
}

function StudioIntro({ t }) {
  return <section className="studio-intro section-wrap section-block" id="studio">
    <div className="intro-index reveal"><span>V / 01</span><div className="intro-mark">V<span>.</span></div><small>INDEPENDENT · AGRICULTURE</small></div>
    <div className="intro-copy reveal">
      <div className="section-kicker">{t.introKicker}</div>
      <h2>{t.introTitleA}<br/><em>{t.introTitleB}</em></h2>
      <p>{t.introText}</p>
      <div className="principles">
        {[t.principle1,t.principle2,t.principle3].map((p,i)=><div key={p}><span>0{i+1}</span><b>{p}</b><Check size={15}/></div>)}
      </div>
    </div>
  </section>;
}

function Solutions({ t }) {
  return <section className="solutions-section section-block" id="solutions"><div className="section-wrap">
    <div className="solutions-heading reveal"><div><div className="section-kicker">{t.solutionsKicker}</div><h2>{t.solutionsTitleA}<br/><em>{t.solutionsTitleB}</em></h2></div><p>{t.solutionsIntro}</p></div>
    <div className="solutions-grid">{t.solutions.map(([n,title,desc,items])=><article className="solution-card reveal" key={n}><span className="solution-no">{n}</span><h3>{title}</h3><p>{desc}</p><ul>{items.map(item=><li key={item}><Check size={13}/>{item}</li>)}</ul></article>)}</div>
  </div></section>;
}

function Product({ t }) {
  return <section className="product-section" id="product"><div className="section-wrap product-layout">
    <div className="product-copy reveal">
      <div className="section-kicker">{t.productKicker}</div>
      <div className="product-label"><span className="live-dot"/>{t.productLabel}</div>
      <h2>{t.productTitle}<span className="product-version">V1</span></h2>
      <h3>{t.productSubtitle}</h3>
      <p>{t.productText}</p>
      <p className="product-boundary"><Check size={15}/>{t.productNote}</p>
      <div className="product-actions">
        <a className="button button-primary" href={JARVIS_URL} target="_blank" rel="noreferrer">{t.openTool}<ExternalLink size={15}/></a>
        <a className="button button-quiet" href="#case-study">{t.seeEvidence}<ArrowDown size={15}/></a>
      </div>
    </div>
    <div className="product-panel reveal">
      <div className="panel-top"><span>VARIAJARVIS / RUNTIME LOGIC</span><span>V1.0</span></div>
      <div className="water-visual"><div className="water-ring ring-1"/><div className="water-ring ring-2"/><div className="water-ring ring-3"/><div className="water-drop"><Droplets size={32}/><b>mm → L</b></div></div>
      <div className="panel-columns">
        <div><small>INPUTS</small>{t.productInputs.map((x,i)=><p key={x}><span>0{i+1}</span>{x}</p>)}</div>
        <div><small>OUTPUTS</small>{t.productOutputs.map((x,i)=><p key={x}><Check size={12}/>{x}</p>)}</div>
      </div>
      <div className="panel-bottom"><span>CALCULATE · REVIEW · APPLY</span><span>01 / 01</span></div>
    </div>
  </div></section>;
}

const runtimeRows = [
  { key: "note50", target: "114.31", minutes: 39, width: 49 },
  { key: "note75", target: "171.47", minutes: 58, width: 75 },
  { key: "note100", target: "228.62", minutes: 77, width: 100 }
];

function CaseStudy({ t, lang }) {
  const published = [{label:"50% ETc",value:"27.28",width:49},{label:"75% ETc",value:"44.14",width:79},{label:"100% ETc",value:"55.55",width:100}];
  return <section className="case-section" id="case-study"><div className="section-wrap">
    <div className="case-heading reveal"><div><div className="section-kicker">{t.caseKicker}</div><h2>{t.caseTitleA}<br/><em>{t.caseTitleB}</em></h2></div><p>{t.caseIntro}</p></div>
    <div className="study-banner reveal"><div className="study-badge"><FlaskConical size={15}/>{t.studyTag}</div><div className="study-meta"><div><small>LOCATION</small><b>{t.studyPlace}</b></div><div><small>CROP</small><b>{t.studyCrop}</b></div><div><small>PERIOD</small><b>{t.studyPeriod}</b></div></div></div>
    <div className="case-grid">
      <article className="case-card source-card reveal"><div className="case-card-heading"><span>01</span><h3>{t.sourceTitle}</h3></div><div className="source-rows">{t.sourceRows.map(([a,b])=><div key={a}><span>{a}</span><b>{b}</b></div>)}</div></article>
      <article className="case-card calc-card reveal"><div className="case-card-heading"><span>02</span><h3>{t.calcTitle}</h3></div><div className="formula">ETc = Kc × ETo <i>→</i> 8.9585 mm/day</div><div className="calc-big"><b>228.62</b><span>L / PALM / DAY</span></div><p>{t.calcText}</p><div className="runtime-table">
        <div className="runtime-header"><span>{t.treatment}</span><span>{t.netTarget}</span><span>{t.runtime}</span></div>
        {runtimeRows.map((r)=><div className="runtime-row" key={r.key}><b>{t[r.key]}</b><span>{r.target} L</span><strong>{r.minutes} min</strong></div>)}
      </div></article>
    </div>
    <article className="published-card reveal"><div className="published-copy"><div className="section-kicker">PUBLISHED EXPERIMENTAL RESULTS</div><h3>{t.publishedTitle}</h3><p>{t.publishedText}</p></div><div className="published-chart"><div className="chart-label">{t.waterApplied} <span>m³ / palm</span></div>{published.map((x)=><div className="bar-row" key={x.label}><span>{x.label}</span><div className="bar-track"><i style={{width:x.width+"%"}}/></div><b>{x.value}</b></div>)}</div></article>
    <div className="limitations reveal"><div className="limitations-head"><span>!</span><h3>{t.limitationsTitle}</h3></div><ul>{t.limitations.map(x=><li key={x}><span>—</span>{x}</li>)}</ul><p className="case-conclusion">{t.caseConclusion}</p></div>
    <div className="case-source"><span>MOHAMMED ET AL. · AGRONOMY · 2021 · 11(11), 2256</span><a href="https://doi.org/10.3390/agronomy11112256" target="_blank" rel="noreferrer">{t.sourceLink}<ArrowUpRight size={14}/></a></div>
  </div></section>;
}

function Portfolio({ t }) {
  return <section className="portfolio-section section-block" id="portfolio"><div className="section-wrap">
    <div className="portfolio-heading reveal"><div><div className="section-kicker">{t.portfolioKicker}</div><h2>{t.portfolioTitleA}<br/><em>{t.portfolioTitleB}</em></h2></div><p>{t.portfolioIntro}</p></div>
    <div className="portfolio-grid">
      <article className="portfolio-card portfolio-vision reveal"><div className="portfolio-index">V / 02</div><div className="portfolio-content"><div className="section-kicker">CROP INTELLIGENCE</div><h3>{t.visionTitle}</h3><h4>{t.visionSubtitle}</h4><p>{t.visionText}</p><span className="portfolio-status">{t.visionStatus}</span></div></article>
      <article className="portfolio-card portfolio-carbon reveal"><div className="portfolio-index">V / 03</div><div className="portfolio-content"><div className="section-kicker">SOIL INTELLIGENCE</div><h3>{t.carbonTitle}</h3><h4>{t.carbonSubtitle}</h4><p>{t.carbonText}</p><span className="portfolio-status">{t.carbonStatus}</span></div></article>
    </div>
  </div></section>;
}

function BusinessModel({ t }) {
  return <section className="business-section section-block" id="business-model"><div className="section-wrap">
    <div className="business-heading reveal"><div><div className="section-kicker">{t.modelKicker}</div><h2>{t.modelTitleA}<br/><em>{t.modelTitleB}</em></h2></div><p>{t.modelIntro}</p></div>
    <div className="business-grid">
      <article className="business-card reveal"><span className="business-no">{t.saasTitle}</span><h3>VariaJarvis & future tools</h3><p>{t.saasText}</p><span className="business-tag">CURRENT FREE TOOL · FUTURE SUBSCRIPTIONS</span></article>
      <article className="business-card reveal"><span className="business-no">{t.b2bTitle}</span><h3>Specialized B2B work</h3><p>{t.b2bText}</p><div className="engagement-list">{t.engagementTypes.map(([name,desc])=><div key={name}><b>{name}</b><span>{desc}</span></div>)}</div></article>
    </div>
    <p className="business-note">{t.modelNote}</p>
  </div></section>;
}

function Approach({ t }) {
  return <section className="approach-section section-block" id="approach"><div className="section-wrap">
    <div className="approach-heading reveal"><div><div className="section-kicker">{t.approachKicker}</div><h2>{t.approachTitleA}<br/><em>{t.approachTitleB}</em></h2></div><p>{t.approachText}</p></div>
    <div className="steps-grid">{t.steps.map(([n,title,desc],i)=><article className="step-card reveal" key={n}><span className="step-no">{n}</span><div className="step-line"><i style={{animationDelay:(i*.2)+"s"}}/></div><h3>{title}</h3><p>{desc}</p></article>)}</div>
  </div></section>;
}

function Contact({ t }) {
  const subject = encodeURIComponent("Project enquiry — Varia Studio");
  const body = encodeURIComponent("Hello Varia Studio,\n\nI'd like to discuss an agricultural technology project.\n\nThe problem / workflow:\nData available:\nDesired outcome:\nTimeline:\n");
  return <section className="contact-section" id="contact"><div className="section-wrap contact-panel reveal">
    <div className="contact-main"><div className="section-kicker">{t.contactKicker}</div><h2>{t.contactTitleA}<br/><em>{t.contactTitleB}</em></h2><p>{t.contactText}</p><a className="button button-primary" href={"mailto:"+EMAIL+"?subject="+subject+"&body="+body}>{t.contact}<ArrowUpRight size={16}/></a></div>
    <div className="contact-details"><div><small>{t.emailLabel}</small><a href={"mailto:"+EMAIL}>{EMAIL}<ArrowUpRight size={14}/></a></div><div><small>{t.socialLabel}</small><a href={X_URL} target="_blank" rel="noreferrer">@thevaria_studio <ArrowUpRight size={14}/></a></div><div className="contact-stamp">V<span>.</span><small>FROM IRAN<br/>FOR THE WORLD</small></div></div>
  </div></section>;
}

function Footer({ t }) {
  return <footer className="footer"><div className="section-wrap footer-inner"><Brand/><span>{t.footerLine}</span><span>© {new Date().getFullYear()} VARIA STUDIO</span><a href="#top">↑</a></div><div className="section-wrap footer-disclaimer">{t.disclaimer}</div></footer>;
}

export default function App() {
  if (window.location.pathname === "/workflow-friction-index" || window.location.pathname === "/workflow-friction-index/") return <WorkflowFriction />;
  const [lang,setLang] = useState("en");
  const t = copy[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.title = lang === "fa" ? "واریا استودیو | استودیوی فناوری کشاورزی" : "Varia Studio | Agricultural Technology Studio";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = lang === "fa"
      ? "واریا استودیو، استودیوی مستقل فناوری کشاورزی؛ توسعه محصولات دیجیتال علمی و راهکارهای داده‌محور برای کشاورزی."
      : "Varia Studio is an independent agricultural technology studio building science-driven digital products and practical data solutions for agriculture.";
  },[lang]);
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { nodes.forEach(n=>n.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    nodes.forEach(n=>observer.observe(n));
    return ()=>observer.disconnect();
  },[lang]);
  return <div className={"site-root "+(lang==="fa"?"is-fa":"is-en")}><Navbar t={t} lang={lang} setLang={setLang}/><main><Hero t={t}/><StudioIntro t={t}/><Solutions t={t}/><Product t={t}/><Portfolio t={t}/><CaseStudy t={t} lang={lang}/><BusinessModel t={t}/><Approach t={t}/><section className="founder-section section-wrap"><div className="founder-mark reveal">M<span>K</span></div><div className="founder-copy reveal"><div className="section-kicker">{t.aboutKicker}</div><h2>{t.aboutTitleA}<br/><em>{t.aboutTitleB}</em></h2><p>{t.aboutText}</p><span>MAHDIEH KAZEMI · FOUNDER</span></div></section><Contact t={t}/></main><Footer t={t}/></div>;
}
