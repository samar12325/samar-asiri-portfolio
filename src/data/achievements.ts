import { appreciationCertificates, type StudyId } from "./certifications";
import { Award, Building2, Layers, MonitorCheck, TrendingDown, type LucideIcon } from "lucide-react";
import type { Language } from "@/lib/language";

export const impactHeading = {
  ar: {
    title: "إنجازات تصنع أثرًا",
    description: "من إدارة المشاريع إلى تطوير الحلول الرقمية، خبرات عملية ونتائج ملموسة.",
  },
  en: {
    title: "Achievements That Make an Impact",
    description: "From project management to digital solutions, delivering practical experience and measurable results.",
  },
};

export type Achievement = {
  id: string;
  icon: LucideIcon;
  value: number;
  variant?: "percent" | "placement";
  target?: { study: StudyId } | { href: string };
} & Record<Language, { title: string; description: string }>;

export const achievements: Achievement[] = [
  {
    id: "workflows",
    icon: TrendingDown,
    value: 80,
    variant: "percent",
    target: { study: "complaints" },
    ar: { title: "تقليل الإجراءات اليدوية", description: "نظام إدارة بلاغات 937 بمستشفى الملك عبدالعزيز." },
    en: { title: "Reduction in Manual Workflows", description: "937 Complaint Management System at King Abdulaziz Hospital." },
  },
  {
    id: "delivered",
    icon: Layers,
    value: 5,
    target: { href: "#projects" },
    ar: { title: "مشاريع تقنية منفذة", description: "خبرة عملية في تنفيذ المشاريع التقنية." },
    en: { title: "Technical Projects Delivered", description: "Hands-on experience delivering technical projects." },
  },
  {
    id: "live",
    icon: MonitorCheck,
    value: 2,
    target: { href: "#hospital-projects" },
    ar: { title: "مشاريع تعمل فعليًا", description: "مشاريع مطبقة داخل مستشفى الملك عبدالعزيز." },
    en: { title: "Live Projects", description: "Projects deployed and operational at King Abdulaziz Hospital." },
  },
  {
    id: "departments",
    icon: Building2,
    value: 5,
    ar: { title: "أقسام مستفيدة", description: "حلول رقمية تدعم العمليات في القطاع الصحي." },
    en: { title: "Departments Supported", description: "Digital solutions supporting healthcare operations." },
  },
  {
    id: "certificates",
    icon: Award,
    value: appreciationCertificates.length,
    target: { href: "#appreciation" },
    ar: { title: "شهادات شكر وتقدير", description: "تقدير للجهود والمساهمات." },
    en: { title: "Certificates of Appreciation", description: "Recognition for contributions and efforts." },
  },
  {
    id: "competition",
    icon: Award,
    value: 2,
    variant: "placement",
    target: { href: "#featured-award" },
    ar: { title: "المركز الثاني", description: "مسابقة التطوع الصحي في تصميم واجهات المستخدم." },
    en: { title: "Second Place", description: "Healthcare Volunteering Competition – UI Design." },
  },
];
