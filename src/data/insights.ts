import type { Language } from "@/lib/language";
export const access = {
  ar: {
    title: "نموذج التحكم الهجين بالوصول",
    nodes: [
      "مدير النظام",
      "صلاحيات الدور",
      "صلاحيات فردية",
      "صلاحيات المستخدم الفعلية",
      "نسبة كل معلومة إلى مُدخلها",
    ],
    body: [
      "يدير مدير النظام الصلاحيات مركزيًا. يحدد الدور الوظيفي الصلاحيات الأساسية المشتركة بين المستخدمين.",
      "يمكن للمدير منح مستخدم بعينه صلاحيات إضافية دون تغيير صلاحيات زملائه في الدور نفسه.",
      "يربط النظام كل معلومة بمن أدخلها، ما يتيح تحديد المسؤول عن الإدخال عند متابعة البلاغ.",
    ],
  },
  en: {
    title: "Hybrid Access Control Model",
    nodes: [
      "System administrator",
      "Role defaults",
      "Individual grants",
      "Effective user permissions",
      "Data entry attribution",
    ],
    body: [
      "The system administrator manages access centrally. Role-based access control (RBAC) sets the baseline for users with the same job function.",
      "User-specific permissions let the administrator grant additional access to one person while leaving colleagues’ permissions unchanged.",
      "For data traceability and accountability, each entry is associated with the user who supplied it. Teams can identify who entered each piece of information during follow-up.",
    ],
  },
};
export const insightLabels = {
  ar: {
    title: "ما وراء القرارات التقنية",
    read: "قراءة المقال",
    link: "المنشور على LinkedIn",
  },
  en: {
    title: "Behind Technical Decisions",
    read: "Read article",
    link: "View on LinkedIn",
  },
};
type Article = {
  id: string;
  image: string;
  publishedAt: string | null;
  linkedInUrl: string | null;
  content: Record<
    Language,
    {
      title: string;
      category: string;
      description: string;
      paragraphs: string[];
    }
  >;
};
export const articles: Article[] = [
  {
    id: "937-access",
    image: "/access.svg",
    // Add the verified LinkedIn post URL and ISO publication date (YYYY-MM-DD) together.
    linkedInUrl: null,
    publishedAt: null,
    content: {
      ar: {
        title: "كيف تمنح موظفًا صلاحية إضافية دون المساس بصلاحيات الآخرين؟",
        category: "إدارة المشاريع التقنية / حوكمة تقنية المعلومات",
        description:
          "تجربة في تصميم نموذج صلاحيات هجين لنظام إدارة بلاغات 937.",
        paragraphs: [
          "في نظام بلاغات 937 بمستشفى الملك عبدالعزيز، كان تحديد من يستطيع الوصول إلى المعلومة جزءًا من تحليل سير العمل. بدأت بتحديد المهام المشتركة بين شاغلي الدور الواحد، ثم النظر في المهام التي تخصّ مستخدمًا بعينه.",
          "يوضح الفرق بين الدور والمستخدم سبب اختيار النموذج الهجين. إذا احتاج شخص إلى مهمة إضافية، فإن تعديل الدور يمنحها لكل من يشغله. يتيح المنح الفردي لمدير النظام حصرها في الشخص المعني.",
          "وبعد تحديد من يملك صلاحية الإدخال، يبقى سؤال آخر عند المتابعة. من أدخل المعلومة فعليًا؟ يربط النظام المعلومة بالمستخدم الذي سجّلها، فيعرف الفريق إلى من يرجع للاستفسار عنها.",
        ],
      },
      en: {
        title: "How Can You Grant Extra Access Without Changing Everyone Else’s Permissions?",
        category: "Technical Project Management / IT Governance",
        description:
          "A practical look at hybrid access control in the 937 complaint management system.",
        paragraphs: [
          "In the 937 system at King Abdulaziz Hospital, defining access was part of understanding the workflow. I started with the tasks shared by people in the same role and considered which responsibilities could vary by individual.",
          "Changing a role to accommodate one extra task gives that ability to every member of the role. A hybrid model keeps shared permissions together and lets the system administrator grant the extra permission directly to the person who needs it.",
          "Permission to enter information answers only part of the follow-up question. Who actually supplied a particular detail? Associating each entry with its author gives the team a person to consult when a detail needs clarification.",
        ],
      },
    },
  },
];
