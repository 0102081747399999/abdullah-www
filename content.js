// =====================================================
//  كل محتوى الموقع هنا — عدّل النصوص والروابط وأضف/احذف عناصر
//  الصور: حطها في فولدر images/ واكتب مسارها مثل "images/me.jpg"
//  أو استخدم رابط صورة مباشر (https://...)
// =====================================================
export const content = {
  profile: {
    name: "عبدالله محمد السيد",
    nameEn: "Abdullah Mohammed Al-Sayed",
    role: "مبرمج ومطوّر ويب (Front End & AI Software Development)",
    summary: "مجالي البرمجة وتطوير واجهات الويب الأمامية والبرمجيات بالذكاء الاصطناعي — أحوّل الأفكار إلى مشاريع رقمية مبتكرة.",
    avatar: "",                    // صورتك الشخصية، مثال: "images/me.jpg"
    heroImage: "images/hero-photo.jpg", // الصورة الرئيسية بعرض الشاشة
    video: "",                     // تم إيقاف الفيديو والموسيقى
    cv: "",                        // رابط ملف الـ CV (PDF) مثال: "files/cv.pdf"
    age: "20 سنة",
    location: "مصر - كفر الشيخ - الرياض - السيد خليل",
    bio: "أنا عبدالله محمد السيد، عمري 20 سنة، من مصر (كفر الشيخ - الرياض - السيد خليل)، وطالب حالياً بالفرقة الثالثة في معهد الشريف.\nمجالي هو البرمجة، وأتخصص في تطوير واجهات الويب الأمامية (Front End) وتطوير البرمجيات بالذكاء الاصطناعي (AI Software Development).\nحاصل على شهادات معتمدة من Courses Zone Academy في ICDL وFront End وAI Software Development، وأسعى دائماً لتطوير مهاراتي وبناء مشاريع رقمية عملية ومبتكرة.",
    footer: "مبرمج ومطوّر ويب — متاح للعمل والتعاون"
  },

  stats: [
    { value: "1",   label: "سنة خبرة" },
    { value: "+50", label: "مشروع منفّذ" },
    { value: "+30", label: "عميل سعيد" },
    { value: "3",   label: "شهادات معتمدة" }
  ],

  about: [
    { title: "من أنا؟",        text: "مبرمج شاب (20 سنة) وطالب بالفرقة الثالثة في معهد الشريف، أركز على مجال البرمجة وبناء تطبيقات ومواقع الويب الحديثة." },
    { title: "مجالي وشغفي",    text: "البرمجة، تطوير واجهات المستخدم (Front End)، وتوظيف الذكاء الاصطناعي في تطوير البرمجيات." },
    { title: "أهدافي",         text: "الاستمرار في التعلّم العملي وتنفيذ مشاريع برمجية عالية الجودة تخدم المستخدمين وتحل مشكلات حقيقية." },
    { title: "قيمي في الشغل",  text: "الالتزام، الجودة، الدقة في التفاصيل، والتعلّم المستمر." }
  ],

  skills: [
    { name: "HTML & CSS",              level: 99 },
    { name: "JavaScript",              level: 99 },
    { name: "Front End Development",   level: 99 },
    { name: "AI Software Development", level: 99 },
    { name: "التواصل",                 level: 99 },
    { name: "العمل الجماعي",           level: 99 }
  ],

  experience: [
    { title: "المسمى الوظيفي", company: "اسم الشركة / عمل حر", period: "2025 - الآن (سنة خبرة)",
      text: "اكتب مهامك وإنجازاتك هنا." }
  ],

  education: [
    { title: "طالب بالفرقة الثالثة", company: "معهد الشريف", period: "الفرقة الثالثة - حالياً",
      text: "أدرس حالياً في السنة الثالثة بمعهد الشريف." },
    { title: "ICDL — الرخصة الدولية لقيادة الحاسب الآلي", company: "Courses Zone", period: "12/7/2025",
      text: "شهادة إتمام كورس ICDL مع تنفيذ المشروع النهائي تحت إشراف المدرب Ahmed Okasha." },
    { title: "AI Software Development", company: "Courses Zone Academy", period: "شهادة إنجاز",
      text: "شهادة إنجاز (Best Reward) في تطوير البرمجيات بالذكاء الاصطناعي مع تنفيذ المشروع النهائي تحت إشراف المدرب Mohammed Elbatat." },
    { title: "Front End Development", company: "Courses Zone Academy", period: "شهادة إنجاز",
      text: "شهادة إنجاز (Best Reward) في تطوير واجهات الويب الأمامية (Front End) مع تنفيذ المشروع النهائي تحت إشراف المدرب Mohammed Elbatat." }
  ],

  certificates: [
    { title: "ICDL — الرخصة الدولية لقيادة الحاسب الآلي", issuer: "Courses Zone", trainer: "Ahmed Okasha", date: "12/7/2025",
      badge: "شهادة إتمام معتمدة", orientation: "landscape",
      text: "شهادة إتمام كورس ICDL مع تنفيذ المشروع النهائي ومراجعته بنجاح تحت إشراف المدرب Ahmed Okasha.",
      image: "images/cert-icdl.jpg" },
    { title: "AI Software Development", issuer: "Courses Zone Academy", trainer: "Mohammed Elbatat", date: "تطوير برمجيات بالذكاء الاصطناعي",
      badge: "★ Best Reward", orientation: "portrait",
      text: "شهادة إنجاز وتفوق في تطوير البرمجيات بالذكاء الاصطناعي مع تسليم المشروع النهائي بنجاح.",
      image: "images/cert-ai-software.jpg" },
    { title: "Front End Development", issuer: "Courses Zone Academy", trainer: "Mohammed Elbatat", date: "تطوير واجهات الويب الأمامية",
      badge: "★ Best Reward", orientation: "portrait",
      text: "شهادة إنجاز وتفوق في تطوير واجهات الويب الأمامية (Front End) مع تسليم المشروع النهائي بنجاح.",
      image: "images/cert-frontend.jpg?v=2" }
  ],

  projects: [
    { title: "مشروع 1", text: "وصف المشروع ودورك فيه.", link: "https://example.com",
      image: "https://picsum.photos/seed/p1/800/500" },
    { title: "مشروع 2", text: "وصف المشروع ودورك فيه.", link: "https://example.com",
      image: "https://picsum.photos/seed/p2/800/500" },
    { title: "مشروع 3", text: "وصف المشروع ودورك فيه.", link: "",
      image: "https://picsum.photos/seed/p3/800/500" }
  ],

  workLinks: [
    { label: "Portfolio",  link: "https://example.com", text: "معرض أعمالي الكامل" },
    { label: "Behance",    link: "https://behance.net", text: "تصاميمي ومشاريعي" },
    { label: "GitHub",     link: "https://github.com",  text: "الأكواد والمشاريع المفتوحة" },
    { label: "YouTube",    link: "https://youtube.com", text: "فيديوهات شغلي" }
  ],

  gallery: [
    { title: "صورة 1", date: "2024", text: "قصة الصورة وتفاصيلها.", image: "https://picsum.photos/seed/g1/1200/800" },
    { title: "صورة 2", date: "2024", text: "قصة الصورة وتفاصيلها.", image: "https://picsum.photos/seed/g2/1200/800" },
    { title: "صورة 3", date: "2023", text: "قصة الصورة وتفاصيلها.", image: "https://picsum.photos/seed/g3/1200/800" },
    { title: "صورة 4", date: "2023", text: "قصة الصورة وتفاصيلها.", image: "https://picsum.photos/seed/g4/1200/800" }
  ],

  phoneNumbers: [
    { label: "الرقم الأساسي (واتساب + اتصال)", number: "01020817473", tel: "+201020817473", whatsapp: "https://wa.me/201020817473" },
    { label: "الرقم الثاني (اتصال)", number: "01064362871", tel: "+201064362871", whatsapp: "" }
  ],

  contacts: [
    { label: "واتساب",    link: "https://wa.me/201020817473", text: "01020817473" },
    { label: "الإيميل",   link: "mailto:you@example.com" },
    { label: "LinkedIn",  link: "https://linkedin.com" }
  ]
};
