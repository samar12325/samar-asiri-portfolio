import { Blocks, CodeXml, PanelsTopLeft, Workflow, ClipboardList } from "lucide-react";
import { engineering } from "./skills";

export const expertiseCopy = {
  ar: {
    title: "مجالات خبرتي",
    description: "إدارة المشاريع بعقلية تقنية.",
    tools: "الأدوات والتقنيات",
    show: "عرض جميع التقنيات",
    hide: "عرض أقل",
  },
  en: {
    title: "Core Expertise",
    description: "Managing Projects with a Technical Mindset.",
    tools: "Tools & Technologies",
    show: "Show All Technologies",
    hide: "Show Fewer Technologies",
  },
};

export const expertise = [
  {
    icon: ClipboardList,
    featured: true,
    ar: {
      title: "إدارة المشاريع التقنية",
      items: ["تخطيط المشاريع وتنفيذها", "إدارة نطاق المشروع", "إدارة أصحاب المصلحة", "إدارة المهام والجدول الزمني"],
    },
    en: {
      title: "Technical Project Management",
      items: ["Project Planning & Execution", "Scope Management", "Stakeholder Management", "Task & Schedule Management"],
    },
  },
  {
    icon: Workflow,
    ar: {
      title: "تحليل الأعمال والتحول الرقمي",
      items: ["تحليل المتطلبات", "تحسين الإجراءات", "التحول الرقمي"],
    },
    en: {
      title: "Business Analysis & Digital Transformation",
      items: ["Requirements Analysis", "Process Improvement", "Digital Transformation"],
    },
  },
  {
    icon: CodeXml,
    ar: {
      title: "هندسة البرمجيات",
      items: ["تطوير الواجهات والأنظمة الخلفية", "واجهات REST وقواعد البيانات", "نشر التطبيقات"],
    },
    en: {
      title: "Software Engineering",
      items: ["Full-Stack Development", "REST APIs & Databases", "Deployment"],
    },
  },
  {
    icon: Blocks,
    ar: {
      title: "تصميم الأنظمة",
      items: ["التحكم بالوصول", "تصميم الأنظمة", "تتبّع مصدر البيانات"],
    },
    en: {
      title: "System Design",
      items: ["Access Control", "System Design", "Data Traceability"],
    },
  },
  {
    icon: PanelsTopLeft,
    ar: {
      title: "تصميم واجهات وتجربة المستخدم",
      items: ["تصميم واجهات المستخدم وتجربته", "النماذج الأولية", "التصميم المتجاوب"],
    },
    en: {
      title: "UI/UX Design",
      items: ["User Interface & Experience Design", "Prototyping", "Responsive Design"],
    },
  },
];

// Local SVGs from https://github.com/devicons/devicon/tree/v2.17.0/icons
export const technologies = [
  { name: "Next.js", logo: "nextjs" },
  { name: "React", logo: "react" },
  { name: "TypeScript", logo: "typescript" },
  { name: "NestJS", logo: "nestjs" },
  { name: "Node.js", logo: "nodejs" },
  { name: "MySQL", logo: "mysql" },
  { name: "Figma", logo: "figma" },
  { name: "GitHub", logo: "github" },
];

export const otherTechnologies = engineering.filter(
  (name) => !technologies.some((tech) => tech.name === name),
);
