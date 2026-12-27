import { MapPin, Palette, Globe, Zap } from "lucide-react";
export const aboutContent = {
  ar: {
    badge: "تعرّف عليّ",
    title: "عني",
    paragraphs: [
      "مهندسة برمجيات وخريجة جامعة أم القرى، أمتلك خبرة عملية في إدارة وتنفيذ المشاريع التقنية، بدءًا من تحليل المتطلبات والتخطيط، مرورًا بالتصميم والتطوير، وصولًا إلى الإطلاق. أجمع بين المعرفة التقنية وفهم احتياجات الأعمال لتقديم حلول رقمية متكاملة تدعم الكفاءة التشغيلية والتحول الرقمي.",
      "أبدأ بتحديد خطوات العمل الحالية، ثم أحوّل احتياجات الفريق إلى متطلبات وخطة تنفيذ. في مستشفى الملك عبدالعزيز، شاركت في تحليل وتصميم وتطوير نظام بلاغات 937. كان من المهم أن تعرف الأقسام حالة البلاغ، وأن تكون صلاحيات كل مستخدم واضحة.",
      "أربط تصميم الواجهات وتجربة المستخدم بتطوير التطبيقات وقواعد البيانات ونشر الأنظمة. بالنسبة لي، يبدأ التحول الرقمي بتحسين الخطوات التي يكررها الفريق كل يوم.",
    ],
    highlights: [
      { icon: MapPin, label: "الموقع", value: "مكة المكرمة، السعودية" },
      { icon: Palette, label: "التخصص", value: "هندسة برمجيات" },
      { icon: Globe, label: "المجال", value: "إدارة المشاريع التقنية" },
      { icon: Zap, label: "التركيز", value: "التحول الرقمي" },
    ],
  },
  en: {
    badge: "Get to know me",
    title: "About Me",
    paragraphs: [
      "Software Engineer and Umm Al-Qura University graduate with hands-on experience in technical project management and end-to-end software development. I combine technical expertise with business understanding to deliver digital solutions, from requirements analysis and project planning to design, development, and deployment, supporting operational efficiency and digital transformation.",
      "I start by mapping how people work, then translate their needs into requirements and a delivery plan. At King Abdulaziz Hospital, I helped analyse, design and develop the 937 complaint system. Departments needed a clear view of each complaint’s status and a way to manage individual access.",
      "My work connects UI and UX design with application development, databases and deployment. I approach digital transformation by looking for everyday tasks that software can simplify.",
    ],
    highlights: [
      { icon: MapPin, label: "Location", value: "Makkah, Saudi Arabia" },
      { icon: Palette, label: "Specialization", value: "Software Engineering" },
      { icon: Globe, label: "Field", value: "Technical Project Management" },
      { icon: Zap, label: "Focus", value: "Digital Transformation" },
    ],
  },
} as const;
