// =====================================================
//  كل محتوى الموقع هنا — عدّل النصوص والروابط وأضف/احذف عناصر
//  الصور: حطها في فولدر images/ واكتب مسارها مثل "images/me.jpg"
//  أو استخدم رابط صورة مباشر (https://...)
// =====================================================
export const content = {
  profile: {
    name: "عبدالله محمد السيد",
    role: "اكتب مسماك الوظيفي هنا",
    summary: "جملة قصيرة تعرّف بيك وبتشتغل إيه.",
    avatar: "",                    // صورتك الشخصية، مثال: "images/me.jpg"
    video: "videos/intro.mp4",                     // رابط YouTube أو mp4 أو "videos/intro.mp4"
    cv: "",                        // رابط ملف الـ CV (PDF) مثال: "files/cv.pdf"
    age: "20 سنة",
    location: "القاهرة، مصر",
    bio: "اكتب هنا نبذة تفصيلية عنك: مين إنت، بدأت إزاي، إيه اللي بتحبه في شغلك، وإيه أهدافك.\nتقدر تكتب أكتر من سطر وأكتر من فقرة.",
    footer: "متاح للعمل والتعاون"
  },

  stats: [
    { value: "+5",  label: "سنوات خبرة" },
    { value: "+50", label: "مشروع منفّذ" },
    { value: "+30", label: "عميل سعيد" },
    { value: "3",   label: "شهادات معتمدة" }
  ],

  about: [
    { title: "من أنا؟",        text: "اكتب هنا قصتك باختصار." },
    { title: "إيه اللي بحبه",  text: "اكتب اهتماماتك وهواياتك وإيه اللي بيحمّسك." },
    { title: "أهدافي",         text: "اكتب أهدافك المهنية والشخصية." },
    { title: "قيمي في الشغل",  text: "الالتزام، الجودة، والتعلّم المستمر." }
  ],

  skills: [
    { name: "المهارة الأولى",  level: 90 },
    { name: "المهارة الثانية", level: 85 },
    { name: "المهارة الثالثة", level: 80 },
    { name: "المهارة الرابعة", level: 75 },
    { name: "التواصل",         level: 90 },
    { name: "العمل الجماعي",   level: 95 }
  ],

  experience: [
    { title: "المسمى الوظيفي", company: "اسم الشركة", period: "2022 - الآن",
      text: "اكتب مهامك وإنجازاتك هنا." },
    { title: "المسمى الوظيفي السابق", company: "شركة سابقة", period: "2019 - 2022",
      text: "اكتب مهامك وإنجازاتك هنا." }
  ],

  education: [
    { title: "المؤهل الدراسي", company: "اسم الجامعة / المعهد", period: "—",
      text: "التخصص والتقدير." },
    { title: "ICDL — الرخصة الدولية لقيادة الحاسب الآلي", company: "Courses Zone", period: "12/7/2025",
      text: "شهادة إتمام كورس ICDL مع تنفيذ المشروع النهائي تحت إشراف المدرب Ahmed Okasha." },
    { title: "AI Software Development", company: "Courses Zone Academy", period: "شهادة إنجاز",
      text: "شهادة إنجاز (Best Reward) في تطوير البرمجيات بالذكاء الاصطناعي مع تنفيذ المشروع النهائي تحت إشراف المدرب Mohammed Elbatat." },
    { title: "Front End Development", company: "Courses Zone Academy", period: "شهادة إنجاز",
      text: "شهادة إنجاز (Best Reward) في تطوير واجهات الويب الأمامية (Front End) مع تنفيذ المشروع النهائي تحت إشراف المدرب Mohammed Elbatat." }
  ],

  certificates: [
    { title: "ICDL", issuer: "Courses Zone", trainer: "Ahmed Okasha", date: "12/7/2025",
      text: "شهادة إتمام كورس ICDL وتنفيذ المشروع النهائي بنجاح.",
      image: "images/cert-icdl.jpg" },
    { title: "AI Software Development", issuer: "Courses Zone Academy", trainer: "Mohammed Elbatat", date: "Best Reward",
      text: "شهادة إنجاز في تطوير البرمجيات بالذكاء الاصطناعي وتنفيذ المشروع النهائي.",
      image: "images/cert-ai-software.jpg" },
    { title: "Front End", issuer: "Courses Zone Academy", trainer: "Mohammed Elbatat", date: "Best Reward",
      text: "شهادة إنجاز في تطوير واجهات الويب الأمامية (Front End) وتنفيذ المشروع النهائي.",
      image: "images/cert-frontend.jpg" }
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

  contacts: [
    { label: "الإيميل",   link: "mailto:you@example.com" },
    { label: "واتساب",    link: "https://wa.me/201000000000" },
    { label: "LinkedIn",  link: "https://linkedin.com" }
  ]
};
