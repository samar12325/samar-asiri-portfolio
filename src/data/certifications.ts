import { Award, FileBadge, GraduationCap, MailOpen } from "lucide-react";
import type { Language } from "@/lib/language";

export type Certificate = { id: string } & Record<Language, string>;
export const certificatePath = (doc: Certificate, format: "pdf" | "jpg") =>
  `/certificates/${doc.id}.${format}?v=original-3`;

export const testimonialContent = {
  ar: {
    title: "الاعتمادات والإنجازات المهنية",
    description: "خبرات موثقة وإنجازات تستحق التقدير.",
    place: "المركز الثاني",
    competition: "مسابقة التطوع الصحي",
    field: "تصميم واجهات المستخدم",
    appreciation: "معاينة شهادة الشكر",
    experience: "شهادات الخبرة المهنية",
    type: "شهادة خبرة مهنية",
    issuer: "إدارة مستشفى الملك عبدالعزيز",
    preview: "استعراض الشهادة",
    project: "دراسة حالة المشروع",
    open: "فتح PDF",
    zoomIn: "تكبير",
    zoomOut: "تصغير",
    reset: "ملاءمة المستند للنافذة",
    error: "تعذّر تحميل المعاينة. يمكنك فتح ملف PDF.",
  },
  en: {
    title: "Credentials & Recognition",
    description: "Documented Experience and Professional Recognition.",
    place: "Second Place",
    competition: "Healthcare Volunteering Competition",
    field: "UI Design",
    appreciation: "View Certificate of Appreciation",
    experience: "Professional Experience Certificates",
    type: "Professional Experience Certificate",
    issuer: "King Abdulaziz Hospital Administration",
    preview: "View Certificate",
    project: "View Case Study",
    open: "Open PDF",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    reset: "Fit document to window",
    error: "Preview unavailable. You can open the PDF.",
  },
};

export const experienceCertificates = {
  complaints: {
    id: "complaint-experience",
    study: "complaints",
    ar: "شهادة خبرة مهنية — نظام بلاغات 937",
    en: "Professional Experience — 937 Complaint System",
    project: { ar: "نظام بلاغات 937", en: "937 Complaint System" },
  },
  cms: {
    id: "cms-experience",
    study: "cms",
    ar: "شهادة خبرة مهنية — إدارة محتوى موقع المستشفى",
    en: "Professional Experience — Hospital Website CMS",
    project: { ar: "إدارة محتوى موقع المستشفى", en: "Hospital Website CMS" },
  },
} as const;

export type StudyId = keyof typeof experienceCertificates;
export type OpenStudy = (id: StudyId, button: HTMLButtonElement) => void;

export const volunteeringCertificate = {
  id: "ministry-of-health",
  ar: "شهادة شكر — وزارة الصحة (التطوع الصحي)",
  en: "Certificate of Appreciation — Ministry of Health (Health Volunteering)",
};

export const appreciationCertificates = [
  {
    id: "king-abdulaziz-hospital",
    ar: "شهادة شكر — مستشفى الملك عبدالعزيز",
    en: "Certificate of Appreciation — King Abdulaziz Hospital",
  },
  volunteeringCertificate,
  {
    id: "makkah-health-cluster",
    ar: "شهادة شكر — الإدارة التنفيذية للصحة الرقمية (تجمع مكة الصحي)",
    en: "Certificate of Appreciation — Digital Health Executive Administration, Makkah Health Cluster",
  },
];

export const groups = [
  {
    id: "recommendations", icon: MailOpen,
    ar: "خطابات التوصية", en: "Recommendation Letters",
    docs: [{
      id: "recommendation",
      ar: "خطاب توصية — مساعد المدير التنفيذي للصحة الرقمية",
      en: "Recommendation Letter — Assistant Executive Director of Digital Health",
    }],
  },
  {
    id: "appreciation", icon: Award,
    ar: "شهادات الشكر والتقدير", en: "Certificates of Appreciation",
    docs: appreciationCertificates,
  },
  {
    id: "professional-documents", icon: FileBadge,
    ar: "الوثائق المهنية", en: "Professional Documents",
    docs: [{ id: "freelance", ar: "وثيقة العمل الحر", en: "Freelance Work Document" }],
  },
  {
    id: "training", icon: GraduationCap,
    ar: "الدورات التدريبية", en: "Training & Courses",
    docs: [{
      id: "training",
      ar: "ISO 9001 — دورة التوعية بنظام إدارة الجودة | QM-Guru Online Academy",
      en: "ISO 9001 – Awareness Training for Employees | QM-Guru Online Academy",
    }],
  },
];
