// كل محتوى الموقع الثابت بمكان واحد.

export const WHATSAPP_NUMBER = "972568524048";

export const messages = {
  start: "مرحبا أحمد، حابب أحكيلك عن مشروعي ونشوف شو الخدمة المناسبة إلي.",
  logo: "مرحبا أحمد، بدي أطلب تصميم شعار لمشروعي.",
  refresh: "مرحبا أحمد، بدي أجدد هوية مشروعي.",
  full: "مرحبا أحمد، بدي هوية بصرية كاملة لمشروعي.",
} as const;

// "مستشار مشروعك": مساعد ذكي بيرد من بيانات الموقع (الدالة بـ api/chat.ts)
export const assistant = {
  button: "اسأل مستشارك",
  title: "مستشار مشروعك",
  subtitle: "بيرد من معلومات الاستديو",
  welcome:
    "أهلاً فيك! أنا مستشار مشروعك من استديو أحمد. احكيلي عن مشروعك: شو هو ووين وصلت فيه، وأنا بساعدك تعرف أي خدمة بتناسبك.",
  placeholder: "مثلاً: عندي مقهى جديد بنابلس وبدي شعار وهوية بتلفت النظر…",
  send: "ابعث",
  close: "سكّر المستشار",
  whatsappCta: "كمّل مع أحمد على واتساب",
  error: "صار في مشكلة وما قدرت أرد هلأ. جرّب كمان شوي، أو احكي مع أحمد مباشرة على واتساب.",
};

// زر واتساب العائم تحت على الشمال، وفوقه فقاعة بتطلع بعد ثواني
export const whatsappFloat = {
  label: "واتساب",
  bubble: "عندك مشروع وبدك هوية مدروسة وبتلفت النظر؟",
  close: "سكّر الرسالة",
};

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const site = {
  name: "استديو أحمد",
  designer: "أحمد",
  avatar: "ahmad.webp",
};

export type SectionId = "home" | "about" | "services" | "works" | "process" | "testimonials";

export const navLinks: { id: SectionId; label: string }[] = [
  { id: "home", label: "الرئيسية" },
  { id: "about", label: "عني" },
  { id: "services", label: "الخدمات" },
  { id: "works", label: "الأعمال" },
  { id: "process", label: "آلية العمل" },
  { id: "testimonials", label: "الآراء" },
];

// أدوات أدوبي (بألوان أيقوناتها): بتطفي بالهيرو على الأطراف، بعيد عن المحتوى
export const tools = [
  { name: "Adobe Illustrator", short: "Ai", bg: "#330000", fg: "#FF9A00" },
  { name: "Adobe Photoshop", short: "Ps", bg: "#001E36", fg: "#31A8FF" },
];

export const hero = {
  badge: "مصمم هويات بصرية",
  titleLine1: "هوية بصرية بتحكي",
  titleLine2: "قصة وروح مشروعك",
  titleHighlight: "قصة وروح",
  description:
    "بصمم هويات وشعارات للمشاريع الناشئة، بتحكي قصة مشروعك وبتخلي الناس تتذكره من أول نظرة.",
  primaryCta: "ابدأ مشروعك",
  secondaryCta: "شوف أعمالي",
};

export type BrandLogo = { name: string; icon: string };

export const brandLogos: BrandLogo[] = [
  { name: "ركن", icon: "brands/rukn.svg" },
  { name: "لمسة", icon: "brands/lamsa.svg" },
  { name: "ورق", icon: "brands/waraq.svg" },
  { name: "دار القهوة", icon: "brands/dar.svg" },
  { name: "بسمة", icon: "brands/basma.svg" },
  { name: "سنبلة", icon: "brands/sunbula.svg" },
  { name: "مدار", icon: "brands/madar.svg" },
  { name: "نسج", icon: "brands/nasj.svg" },
];

export const about = {
  badge: "نبذة عني",
  title: "مصمم بفهم شغلك قبل ما يرسم",
  highlight: "شغلك",
  text: "أنا أحمد، بشتغل مع المقاهي والمتاجر والعيادات اللي بتبلّش من جديد أو بدها تجدد حضورها. بنمشي مع بعض خطوة بخطوة: بنفهم، بنجرب، وبنسلّم.",
  imageAlt: "صورة أحمد، مصمم الهويات البصرية",
};

export const stats = [
  { value: "+120", label: "مشروع منجز" },
  { value: "+4", label: "سنين خبرة" },
  { value: "+45", label: "شريك نجاح" },
  { value: "98%", label: "رضا العملاء" },
];

export type ServiceIcon = "logo" | "refresh" | "full";

export type Service = {
  icon: ServiceIcon;
  title: string;
  description: string;
  includes: string[];
  duration: string;
  cta: string;
  message: string;
  featured?: boolean;
};

export const servicesSection = { badge: "الخدمات", title: "شو بقدر أعملك", highlight: "أعملك" };

export const services: Service[] = [
  {
    icon: "logo",
    title: "تصميم شعار",
    description: "شعار واضح بيشبه مشروعك وجاهز للنشر والطباعة",
    includes: [
      "٣ أفكار للشعار بنختار منها الأقرب لمشروعك",
      "تعديلين على الفكرة اللي بتختارها",
      "دليل بسيط بيوضح كيف تستخدم الشعار",
      "ملفات جاهزة للطباعة والسوشال ميديا مع الملفات المفتوحة",
    ],
    duration: "٥–٧ أيام",
    cta: "اطلب تصميم شعار",
    message: messages.logo,
  },
  {
    icon: "refresh",
    title: "تجديد هوية",
    description: "لمشروعك القائم اللي صار بده شكل يواكب نموه",
    includes: [
      "جلسة بنراجع فيها هويتك الحالية (شو بيشتغل وشو لا)",
      "تطوير الشعار مع الحفاظ على روحه",
      "ألوان وخطوط محدثة بتناسب مرحلتك الجديدة",
      "دليل انتقال من الهوية القديمة للجديدة",
    ],
    duration: "٢–٣ أسابيع",
    cta: "اطلب تجديد هوية",
    message: messages.refresh,
  },
  {
    icon: "full",
    title: "هوية كاملة",
    description: "كل اللي بيحتاجه مشروعك ليبين بنفس الشكل بكل مكان",
    includes: [
      "شعار بثلاث أفكار وتعديلات لحد ما يرضيك",
      "ألوان وخطوط وعناصر بصرية بتشتغل مع بعض",
      "تصميم المطبوعات (كروت وأوراق رسمية وتغليف)",
      "دليل استخدام شامل للهوية",
      "قوالب سوشال ميديا متناسقة",
      "كل الملفات النهائية والمفتوحة",
    ],
    duration: "٣–٥ أسابيع",
    cta: "اطلب هوية كاملة",
    message: messages.full,
    featured: true,
  },
];

export type WorkCategory = "هوية كاملة" | "شعار" | "تجديد هوية";

export const workFilters: ("الكل" | WorkCategory)[] = ["الكل", "هوية كاملة", "شعار", "تجديد هوية"];

export type Work = {
  id: string;
  title: string;
  short: string;
  category: WorkCategory;
  owner: string;
  problem: string;
  solution: string;
  result: string;
  images: { src: string; alt: string }[];
};

export const worksSection = { badge: "الأعمال", title: "مشاريع اشتغلت عليها", highlight: "مشاريع" };

const img = (file: string, alt: string) => ({ src: `works/${file}.jpg`, alt });

export const works: Work[] = [
  {
    id: "rukn",
    title: "مقهى ركن",
    short: "هوية داخلية لمقهى حارة جديد",
    category: "هوية كاملة",
    owner: "سلمان",
    problem: "اسم جديد بدون أي حضور بصري بيميّزه عن المقاهي اللي حواليه.",
    solution: "شعار مبني على شكل الزاوية، ونظام ألوان وتغليف موحّد.",
    result: "افتتاح بهوية متكاملة، والمقهى صار معروف بالحارة من أول شهر.",
    images: [
      img("rukn-1", "كوب قهوة وعلبة كرتون بشعار مقهى ركن على خلفية بنفسجية"),
      img("rukn-2", "كوبين قهوة بألوان هوية ركن مع الشعار على الحيط"),
      img("rukn-3", "كروت شخصية وستيكر بشعار مقهى ركن"),
    ],
  },
  {
    id: "nasj",
    title: "متجر نسج",
    short: "شعار لمتجر مشغولات يدوية",
    category: "شعار",
    owner: "هبة",
    problem: "متجر صغير بيبيع أونلاين بدون شعار واضح، ومنتجاته بتضيع بين الصفحات المشابهة.",
    solution: "شعار مستوحى من خيوط النسيج المتقاطعة، مع بطاقة تعليق وكيس بنفس الروح.",
    result: "صار للمتجر توقيع بيتعرف عليه الزبون من أول صورة، وزادت الطلبات المتكررة.",
    images: [
      img("nasj-1", "كيس تسوق وبطاقة تعليق بشعار متجر نسج على خلفية زرقا"),
      img("nasj-2", "تطبيقات شعار نسج على بطاقات بألوان الهوية"),
    ],
  },
  {
    id: "madar",
    title: "مدار",
    short: "تطبيق مواعيد بسيط وموثوق",
    category: "هوية كاملة",
    owner: "خالد",
    problem: "تطبيق جديد بفكرة قوية، بس شكله مش موحّد بين التطبيق والسوشال والعروض.",
    solution: "رمز مستوحى من الكوكب ومداره، ونظام ألوان وواجهات موحّد لكل نقاط التواصل.",
    result: "هوية متناسقة بالتطبيق والسوشال، والمستخدمين صاروا يعرفوا التطبيق من لونه.",
    images: [
      img("madar-1", "أيقونة تطبيق مدار وشاشة حجز موعد على جوال"),
      img("madar-2", "ثلاث شاشات من تطبيق مدار بالوضع الفاتح والغامق"),
      img("madar-3", "أيقونة تطبيق مدار بشكل كبير على خلفية زرقا"),
      img("madar-4", "كروت شخصية بهوية مدار"),
    ],
  },
  {
    id: "sunbula",
    title: "سنبلة",
    short: "شعار وتغليف لمخبز الحي",
    category: "شعار",
    owner: "أبو يوسف",
    problem: "مخبز عريق بالحي بدون شعار، وأكياسه عادية ما بتفرّقه عن غيره.",
    solution: "شعار من سنبلتين بسيطتين، وتطبيقه على أكياس الورق والعلب بألوان دافئة.",
    result: "التغليف صار إعلان متنقل، والمخبز صار يستقبل طلبات مناسبات أكثر.",
    images: [
      img("sunbula-1", "علبة وكيس ورق بشعار مخبز سنبلة على خلفية صفرا"),
      img("sunbula-2", "ثلاث أكياس خبز بألوان هوية سنبلة"),
      img("sunbula-3", "ستيكر وكروت بشعار سنبلة"),
    ],
  },
  {
    id: "lamsa",
    title: "صالون لمسة",
    short: "تجديد هوية لصالون عناية وتجميل",
    category: "تجديد هوية",
    owner: "لينا",
    problem: "هوية قديمة صارت تبين مكررة، وما بتعكس مستوى الخدمة الجديد بعد التوسع.",
    solution: "طوّرنا رمز القطرة وخففنا الألوان لدرجات وردية أنعم وأرقى، مع دليل انتقال واضح.",
    result: "الصالون صار يبين أرقى، والزبونات صاروا ينشروا صور المنتجات والكروت.",
    images: [
      img("lamsa-1", "عبوات منتجات عناية بهوية صالون لمسة على خلفية وردية"),
      img("lamsa-2", "كروت شخصية بهوية لمسة المجددة"),
    ],
  },
  {
    id: "waraq",
    title: "مكتبة ورق",
    short: "شعار لمكتبة وقرطاسية",
    category: "شعار",
    owner: "مراد",
    problem: "مكتبة جديدة بدها اسم وشكل بيتذكره الطلاب والأهالي بسهولة.",
    solution: "شعار بورقة شجر بتحكي عن الورق الطبيعي، بلون أخضر هادي وخط عربي واضح.",
    result: "الشعار انطبع على الدفاتر والأكياس، وصار جزء من منتجات المكتبة نفسها.",
    images: [
      img("waraq-1", "دفترين وقلم بشعار مكتبة ورق على خلفية خضرا"),
      img("waraq-2", "كيس وبطاقة تعليق بشعار ورق"),
      img("waraq-3", "شعار مكتبة ورق على خلفية كريمية"),
    ],
  },
  {
    id: "dar",
    title: "دار القهوة",
    short: "تجديد هوية لمحمصة قهوة مختصة",
    category: "تجديد هوية",
    owner: "نادر",
    problem: "محمصة إلها سنين بهوية قديمة ما بتناسب انتقالها للقهوة المختصة.",
    solution: "حافظنا على البيت كرمز وأضفنا حبة القهوة، مع نظام ألوان لكل نوع محصول.",
    result: "الأكياس صارت تنعرض بالمحلات بثقة، ومبيعات التجزئة زادت بشكل واضح.",
    images: [
      img("dar-1", "كيس قهوة وكوب بهوية دار القهوة على خلفية برتقالية"),
      img("dar-2", "ثلاث أكياس قهوة بألوان مختلفة لكل محصول"),
      img("dar-3", "كروت شخصية وستيكر بشعار دار القهوة"),
    ],
  },
  {
    id: "basma",
    title: "عيادة بسمة",
    short: "هوية كاملة لعيادة أسنان",
    category: "هوية كاملة",
    owner: "د. سامي",
    problem: "عيادة جديدة بحي مليان عيادات، وبدها تبين قريبة ومطمئنة مش رسمية وباردة.",
    solution: "رمز ابتسامة مع لمعة، وألوان نعناعية مريحة على الكروت واللافتة والتطبيق.",
    result: "الناس صاروا يحكوا عن العيادة «اللي لونها مريح»، وزادت الحجوزات أونلاين.",
    images: [
      img("basma-1", "كروت شخصية بهوية عيادة بسمة على خلفية نعناعية"),
      img("basma-2", "شاشتين من تطبيق حجز مواعيد عيادة بسمة"),
      img("basma-3", "لافتة دائرية وعلبة بشعار عيادة بسمة"),
      img("basma-4", "عبوة وعلبة منتجات بهوية بسمة"),
    ],
  },
];

export const processSection = { badge: "آلية العمل", title: "كيف بنشتغل مع بعض", highlight: "بنشتغل" };

export const processSteps = [
  {
    title: "احكيلي عن مشروعك",
    text: "بنفهم الفكرة وجمهورك ومنافسينك، وشو بدك الناس تحس لما تشوف هويتك.",
  },
  {
    title: "نتفق على التفاصيل",
    text: "بنحدد مع بعض الخدمة والمدة والميزانية، وشو بالزبط رح تستلم.",
  },
  {
    title: "تصميم وتعديل",
    text: "بصمم الأفكار وبعرضها عليك، وبنعدّل مع بعض لحد ما نوصل لهوية بتمثلك.",
  },
  {
    title: "بتستلم ملفاتك جاهزة",
    text: "بتستلم كل الملفات للطباعة والسوشال، مع دليل بيشرح كيف تستخدمها.",
  },
];

export const testimonialsSection = { badge: "آراء العملاء", title: "شو حكوا عملائي", highlight: "عملائي" };

export const testimonials = [
  {
    name: "خالد",
    project: "تطبيق مدار",
    text: "صار عنا شكل واحد بكل مكان، التطبيق والسوشال، والناس صارت تعرفنا من اللون.",
  },
  {
    name: "ريم",
    project: "مقهى ركن",
    text: "سريع وواضح، وسلّم قبل الموعد.",
  },
  {
    name: "هبة",
    project: "متجر نسج",
    text: "فهم شو بدي من أول جلسة، والشعار طلع بيشبه شغل إيدي بالزبط.",
  },
  {
    name: "أبو يوسف",
    project: "مخبز سنبلة",
    text: "الزباين صاروا يعرفوا أكياسنا من بعيد، والتغليف رفع قيمة الخبز عنا.",
  },
  {
    name: "لينا",
    project: "صالون لمسة",
    text: "جدد هويتنا بدون ما نخسر روحها القديمة، وكل الزبونات لاحظوا الفرق.",
  },
  {
    name: "د. سامي",
    project: "عيادة بسمة",
    text: "كل إشي صار مرتب: الكروت واللافتة والتطبيق. شغل مريح ومنظم من أول يوم.",
  },
];

export const cta = {
  title: "جاهز نبلّش بهوية مشروعك؟",
  highlight: "مشروعك",
  text: "سواء بتحتاج هوية جديدة أو تطوير هويتك الحالية، احكيلي عن مشروعك وبنشوف مع بعض شو الخدمة المناسبة إلك.",
  button: "تواصل معي عبر الواتس",
};

export const footer = {
  description:
    "بحوّل أفكار المشاريع لهويات بصرية واضحة، بتحكي قصة وروح كل مشروع وبتميّزه بسوق مليان تشابه.",
  quickLinks: [
    { id: "works" as SectionId, label: "أعمالي" },
    { id: "services" as SectionId, label: "الخدمات والباقات" },
    { id: "process" as SectionId, label: "آلية العمل" },
    { id: "testimonials" as SectionId, label: "آراء العملاء" },
  ],
  socials: [
    { type: "whatsapp", label: "واتساب", href: waLink(messages.start) },
    { type: "behance", label: "Behance", href: "https://www.behance.net/" },
    { type: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
    { type: "x", label: "X", href: "https://x.com/" },
    { type: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  ] as const,
  copyright: "© ٢٠٢٦ استديو أحمد. جميع الحقوق محفوظة.",
};

// الصور المستخدمة بكاروسيل الهيرو (ديكوري).
export const heroCarouselImages = [
  "works/rukn-1.jpg",
  "works/nasj-1.jpg",
  "works/madar-3.jpg",
  "works/sunbula-1.jpg",
  "works/lamsa-1.jpg",
  "works/waraq-1.jpg",
  "works/dar-1.jpg",
  "works/basma-1.jpg",
  "works/madar-1.jpg",
  "works/sunbula-2.jpg",
  "works/dar-2.jpg",
  "works/basma-3.jpg",
];
