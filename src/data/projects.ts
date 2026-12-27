import project1 from "@/assets/complaint-management-system-cover.webp";
import project2 from "@/assets/hospital-cms-cover.webp";
import project3 from "@/assets/multi-hospital-complaint-system-cover.webp";
import project4 from "@/assets/rahhal-platform-cover.webp";
import project5 from "@/assets/health-volunteering-app-figma-cover.webp";
import project6 from "@/assets/healthfirst-dashboard-cover.webp";
import project1NewComplaint from "@/assets/complaint-system-complaints-page.webp";
import project2Homepage from "@/assets/hospital-cms-home-page.webp";
import project2Servicepage from "@/assets/hospital-cms-services-page.webp";
import project3Homepage from "@/assets/multi-hospital-complaint-home-page.webp";
import { certificatePath, experienceCertificates } from "./certifications";

export const projectsContent = {
  ar: {
    labels: {
      challenge: "التحدي",
      objectives: "أهداف المشروع",
      role: "دوري ومسؤولياتي",
      requirements: "تحليل المتطلبات",
      planning: "التخطيط",
      implementation: "التنفيذ",
      decisions: "القرارات التقنية",
      outcomes: "النتائج",
      lessons: "الدروس المستفادة",
    },
    overview: "نظرة عامة",
    featured: "مشروع مميز",
    badge: "المشاريع",
    title: "المشاريع ودراسات الحالة",
    details: "استعراض دراسة الحالة",
    privacyTitle: "تنبيه الخصوصية:",
    proofDefault: "إثبات تنفيذ المشروع",
    viewDocument: "عرض الوثيقة",
    features: "أبرز الميزات",
    technologies: "التقنيات المستخدمة",
    links: "روابط المشروع",
    liveDemo: "عرض المشروع",
    github: "مستودع GitHub",
    interfaces: "عرض الواجهات",
    figma: "عرض التصميم على Figma",
    screenshots: "صور للواجهات",
    note: "ملاحظة: بعض المشاريع المعروضة تم تنفيذها ضمن بيئات عمل داخلية، لذلك يقتصر العرض على الشرح وصور الواجهات دون روابط تشغيل عامة.",
    projects: [
      {
        organization: "مستشفى الملك عبدالعزيز — تجمع مكة الصحي",
        study: {
          challenge: "تشتّت خطوات تسجيل البلاغ ومتابعته بين إجراءات يدوية.",
          objectives:
            "توحيد التسجيل والتصنيف وتسهيل متابعة الحالة عبر الأقسام.",
          role: [
            {
              title: "إدارة نطاق المشروع",
              description:
                "حدّدت الوظائف المطلوبة وما يدخل ضمن نطاق المشروع وما يقع خارجه. رتّبت المتطلبات حسب الأولوية وتعاملت مع طلبات التغيير وإضافة خصائص جديدة.",
            },
            {
              title: "إدارة أصحاب المصلحة",
              description:
                "اجتمعت بمسؤولي المستشفى وممثلي الأقسام المعنية، وجمعت متطلبات الموظفين والمستخدمين وحلّلتها. نسّقت بين الأقسام للتوفيق بين احتياجاتها، وعرضت النظام على المسؤولين وتلقّيت ملاحظاتهم.",
            },
            {
              title: "إدارة المهام والجدول الزمني",
              description:
                "قسّمت المشروع إلى مراحل ومهام، ورتّبت المهام حسب الأولوية وحدّدت مواعيد إنجازها. تابعت تقدّم العمل والمهام المتبقية، وعدّلت الخطة عند ظهور متطلبات جديدة.",
            },
            {
              title: "تصميم النظام وتطويره",
              description:
                "حلّلت احتياجات الأقسام التشغيلية وشاركت في تصميم النظام وتطويره وتنظيم صلاحيات المستخدمين بما يتناسب مع خطوات تسجيل البلاغات ومتابعتها.",
            },
          ],
          requirements:
            "يحتاج الفريق إلى تحديد الأولوية ومعرفة حالة البلاغ ومن أدخل كل معلومة.",
          planning:
            "قسّمت سير العمل إلى تسجيل وتصنيف ومتابعة، وربطت كل مرحلة باحتياجات الوصول.",
          implementation:
            "طوّرت واجهات لإدارة البلاغات ومتابعتها ولوحات لعرض المؤشرات.",
          decisions:
            "جمعت بين صلاحيات الدور والاستثناءات الفردية ليتعامل مدير النظام مع اختلاف المسؤوليات داخل الدور الواحد.",
          outcomes:
            "انخفضت الإجراءات اليدوية بنسبة 80% في نظام بلاغات 937 بمستشفى الملك عبدالعزيز، وأصبحت متابعة الحالة أسهل.",
          lessons:
            "تحديد من يحتاج إلى كل معلومة أثناء تحليل الإجراءات يساعد على تصميم صلاحيات دقيقة.",
        },
        title: "نظام إدارة بلاغات 937",
        description:
          "منصة داخلية لإدارة بلاغات المرضى مع تصنيف البلاغات ومتابعة الحالة ولوحات تحكم ومؤشرات أداء.",
        summary:
          "منصة داخلية لإدارة بلاغات المرضى مع تصنيف البلاغات ومتابعة الحالة ولوحات تحكم ومؤشرات أداء.",
        features: [
          "تسجيل البلاغات وتصنيفها حسب الأولوية",
          "متابعة حالة البلاغ",
          "لوحات تحكم وتحليلات KPI",
          "دعم تعدد الأقسام والصلاحيات",
        ],
        technologies: [
          "Node.js",
          "Express",
          "MySQL",
          "JavaScript",
          "Chart.js",
          "Tailwind CSS",
        ],
        privacyNote:
          "هذا النظام تم تطويره للاستخدام الداخلي داخل مستشفى الملك عبدالعزيز، لذلك يقتصر العرض هنا على صور للواجهات فقط.",
        proofTitle: "إثبات تنفيذ المشروع",
        proofDescription:
          "شهادة خبرة مهنية صادرة من مستشفى الملك عبدالعزيز توثق مشاركتي في تحليل وتصميم وتطوير نظام إدارة البلاغات الداخلي.",
        proofDocumentUrl: certificatePath(experienceCertificates.complaints, "pdf"),
        screenshots: [{ src: project1NewComplaint, label: "صفحة البلاغات" }],
        studyId: experienceCertificates.complaints.study,
        skillAreas: ["management", "systems"] as const,
        image: project1,
      },
      {
        study: {
          challenge: "كانت تحديثات الموقع تتطلب تعديل الشيفرة.",
          objectives: "تمكين الفريق من تحديث الخدمات والأخبار مباشرة.",
          role: "شاركت في تحليل المحتوى وتصميم لوحة الإدارة وتطويرها.",
          requirements:
            "تختلف حقول الخدمة عن بيانات العيادة أو الخبر، وتتباين صلاحيات المحررين.",
          planning:
            "تنظيم الصفحات بحسب نوع المحتوى ثم تحديد أدوات التحرير المشتركة.",
          implementation:
            "ربط نماذج التحرير بقاعدة البيانات وعرض المحتوى في صفحات الموقع.",
          decisions:
            "فصل بيانات المحتوى في MySQL عن قوالب العرض لتبسيط التحديثات.",
          outcomes:
            "أتاحت لوحة واحدة إدارة الصفحات والأخبار والوسائط دون تعديل برمجي.",
          lessons: "تصنيف المحتوى قبل تصميم النماذج يخفف تعقيد التحرير.",
        },
        title: "نظام إدارة محتوى موقع المستشفى - مستشفى الملك عبدالعزيز",
        description:
          "نظام داخلي لإدارة محتوى موقع المستشفى يتيح التحكم الكامل في الصفحات والمعلومات دون الحاجة للتعديل البرمجي.",
        summary:
          "نظام داخلي لإدارة محتوى موقع المستشفى يتيح التحكم بالصفحات والخدمات والأطباء والأخبار من خلال لوحة تحكم سهلة الاستخدام.",
        features: [
          "إدارة صفحات الموقع والخدمات والأقسام",
          "إدارة بيانات الأطباء والعيادات",
          "إضافة وتحديث الأخبار والإعلانات",
          "إدارة الوسائط والمستخدمين والصلاحيات",
        ],
        technologies: [
          "HTML",
          "Tailwind CSS",
          "JavaScript",
          "Node.js",
          "MySQL",
        ],
        privacyNote:
          "تم تطوير هذا النظام للاستخدام الداخلي داخل مستشفى الملك عبدالعزيز، لذلك يقتصر العرض هنا على صور لواجهات النظام فقط.",
        proofTitle: "إثبات تنفيذ المشروع",
        proofDescription:
          "شهادة خبرة مهنية صادرة من مستشفى الملك عبدالعزيز توثق مشاركتي في تحليل وتصميم وتطوير نظام إدارة محتوى موقع المستشفى الداخلي.",
        proofDocumentUrl: certificatePath(experienceCertificates.cms, "pdf"),
        studyId: experienceCertificates.cms.study,
        screenshots: [
          { src: project2Homepage, label: "الصفحة الرئيسية" },
          { src: project2Servicepage, label: "صفحة الخدمات" },
        ],
        skillAreas: ["analysis", "deployment"] as const,
        image: project2,
      },
      {
        study: {
          challenge: "احتاجت المقارنة بين المستشفيات إلى فصل بيانات كل جهة.",
          objectives: "عرض مؤشرات مشتركة مع إبقاء سجلات كل مستشفى مستقلة.",
          role: "عملت على ربط بيانات الجهات بلوحة المقارنة.",
          requirements:
            "تحتاج كل جهة إلى نطاق بيانات مستقل، بينما تتطلب المقارنة مؤشرات متسقة.",
          planning: "فصل احتياجات العرض المحلي عن احتياجات النظرة المجمّعة.",
          implementation:
            "ربط قواعد بيانات متعددة بلوحة مركزية تستخدم الرسوم البيانية.",
          decisions: "تخصيص قاعدة MySQL لكل جهة لدعم الفصل على مستوى التخزين.",
          outcomes: "أصبح بالإمكان مقارنة الأداء من خلال واجهة مركزية.",
          lessons: "توحيد تعريف المؤشرات ضروري لقراءة الفروق بين الجهات.",
        },
        title: "نظام إدارة بلاغات 937 - على مستوى عدة مستشفيات",
        description:
          "منصة مركزية متقدمة لإدارة بلاغات المرضى على مستوى عدة مستشفيات مع فصل البيانات لكل جهة ولوحات أداء مقارنة.",
        summary:
          "منصة مركزية متعددة الجهات لإدارة البلاغات على مستوى عدة مستشفيات مع فصل البيانات ولوحات أداء مقارنة.",
        features: [
          "بنية Multi-Database Architecture",
          "لوحة مركزية موحدة لعرض وتحليل البيانات",
          "تحليل الأداء والمقارنات بين المستشفيات",
        ],
        technologies: [
          "Node.js",
          "Express.js",
          "MySQL (Multi-Database Architecture)",
          "JavaScript",
          "Chart.js",
          "Tailwind CSS",
        ],
        screenshots: [{ src: project3Homepage, label: "الصفحة الرئيسية" }],
        image: project3,
      },
      {
        study: {
          challenge: "يصعب استيعاب المواعيد ومؤشرات الفروع في شاشة مزدحمة.",
          objectives: "إعداد نموذج واجهة عربية متجاوبة لإدارة العيادات.",
          role: "صممت وطورت واجهات لوحة التحكم.",
          requirements:
            "يحتاج المستخدم إلى ملخص سريع ثم تفاصيل المواعيد والعيادات.",
          planning: "ترتيب الشاشات من ملخص الفروع إلى تفاصيل الخدمة.",
          implementation: "بناء مكوّنات للمؤشرات والمواعيد ببيانات تجريبية.",
          decisions:
            "استخدام مكوّنات React وTypeScript لتسهيل ربط الواجهة بمصدر بيانات لاحقًا.",
          outcomes: "نموذج واجهة قابل للاستعراض دون ربط بسجلات فعلية.",
          lessons:
            "ترتيب المعلومات بحسب أهميتها يحافظ على وضوح الشاشة الصغيرة.",
        },
        title: "HealthFirst - لوحة تحكم لإدارة العيادات",
        description:
          "واجهة لوحة تحكم احترافية لإدارة عيادات متعددة الفروع تركّز على تجربة المستخدم وعرض البيانات التشغيلية بوضوح.",
        summary:
          "نموذج Frontend احترافي مبني باستخدام Next.js وTypeScript مع بيانات تجريبية وجاهز للربط مع أي Backend أو API مستقبلًا.",
        features: [
          "لوحة مؤشرات أداء لعرض حالة العيادات",
          "واجهات للمواعيد والأطباء والمرضى والسجلات الطبية",
          "دعم تعدد العيادات والفروع",
          "تصميم Responsive وداعم للغة العربية",
        ],
        technologies: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "React Components",
        ],
        liveDemoUrl: "https://healthfirst-next-dashboard.vercel.app/",
        githubUrl: "",
        skillAreas: ["design"] as const,
        image: project6,
      },
      {
        study: {
          challenge:
            "تختلف احتياجات الباحث عن رحلة مدرسية عن الباحث عن فعالية محلية.",
          objectives: "تسهيل الاكتشاف والانضمام وتقديم توصيات مخصصة.",
          role: "ساهمت في تطوير تجربة استكشاف الرحلات والفعاليات.",
          requirements:
            "يحتاج المستخدم إلى التمييز بين أنواع الأنشطة قبل الاختيار.",
          planning:
            "تنظيم الرحلة من تصفح الخيارات إلى الاستعانة بالتوصيات والانضمام.",
          implementation: "دمج عرض الرحلات والفعاليات مع المساعدة الذكية.",
          decisions: "استخدام Next.js للواجهة وOpenAI لدعم التوصيات.",
          outcomes: "جمعت المنصة خيارات الرحلات والفعاليات في تجربة واحدة.",
          lessons: "يجب أن تظل خيارات التصفح واضحة حتى عند توفر مساعد ذكي.",
        },
        title: "منصة رحّال",
        description:
          "منصة ذكية للرحلات والفعاليات تساعد المستخدمين على اكتشاف الرحلات المدرسية والجماعية والفعاليات المحلية.",
        summary:
          "تجمع بين تجربة استخدام موحدة وتوصيات ذكية مدعومة بالذكاء الاصطناعي مع تركيز على الأداء والقابلية للتوسع.",
        features: [
          "اكتشاف الرحلات المدرسية والجماعية بسهولة",
          "استعراض الفعاليات المحلية والانضمام إليها",
          "توصيات مخصصة ومساعدات ذكية",
          "أداء عال وبنية قابلة للتوسع",
        ],
        technologies: ["React", "TypeScript", "Next.js", "OpenAI"],
        liveDemoUrl: "https://www.rahhal.it.com/home",
        image: project4,
      },
      {
        study: {
          challenge:
            "يحتاج المتطوع إلى فهم الخطوة التالية دون التنقل بين شاشات كثيرة.",
          objectives: "تصميم مسار واضح وسهل الاستخدام للمتطوعين الصحيين.",
          role: "حلّلت احتياجات المتطوعين وصممت تجربة الاستخدام والواجهات.",
          requirements: "تحديد المعلومات اللازمة في كل خطوة من رحلة المستخدم.",
          planning: "رسم تدفق التنقل قبل إعداد الشاشات التفصيلية.",
          implementation: "تصميم الواجهات والتسلسل البصري في Figma.",
          decisions: "استخدام Figma لمراجعة ترابط الشاشات قبل التطوير.",
          outcomes: "حصل التصميم على المركز الثاني في مبادرة التطوع الصحي.",
          lessons: "وضوح الإجراء التالي يبدأ من ترتيب المحتوى داخل الشاشة.",
        },
        title: "تصميم واجهات تطبيق التطوع الصحي",
        description:
          "تصميم واجهات تطبيق مخصص لخدمة المتطوعين في مجال التطوع الصحي مع تجربة استخدام سلسة وواضحة.",
        summary:
          "تصميم UI/UX لتطبيق التطوع الصحي مع تركيز على وضوح المعلومات وسهولة الاستخدام وتدفقات المستخدم.",
        features: [
          "تصميم واجهات المستخدم",
          "تخطيط تجربة المستخدم",
          "تصميم تدفقات الاستخدام",
          "مراعاة سهولة الوصول والتنقل",
        ],
        technologies: ["Figma"],
        figmaLink:
          "https://www.figma.com/design/LtXqy1IGgJQuXGbVL7fjlj/Untitled?node-id=0-1&t=2ERT63XeeMXtkxEd-1",
        image: project5,
      },
    ],
  },
  en: {
    labels: {
      challenge: "Business Challenge",
      objectives: "Project Objectives",
      role: "My Role & Responsibilities",
      requirements: "Requirements Analysis",
      planning: "Project Planning",
      implementation: "Implementation",
      decisions: "Technical Decisions",
      outcomes: "Project Outcomes",
      lessons: "Lessons Learned",
    },
    overview: "Project Overview",
    featured: "Featured Project",
    badge: "Projects",
    title: "Projects & Case Studies",
    details: "View Case Study",
    privacyTitle: "Privacy note:",
    proofDefault: "Project proof",
    viewDocument: "View document",
    features: "Key Features",
    technologies: "Technologies Used",
    links: "Project Links",
    liveDemo: "Live Demo",
    github: "GitHub Repository",
    interfaces: "Design Preview",
    figma: "View on Figma",
    screenshots: "Interface Screenshots",
    note: "Note: some showcased projects were built in internal work environments, so the public presentation is limited to descriptions and interface screenshots.",
    projects: [
      {
        organization: "King Abdulaziz Hospital — Makkah Health Cluster",
        study: {
          challenge:
            "Manual steps made it difficult to follow a complaint across departments.",
          objectives:
            "Bring registration, prioritisation and follow-up into one workflow.",
          role: [
            {
              title: "Scope Management",
              description:
                "I defined the required features and clarified what the project would include and exclude. I prioritised requirements and handled change requests and feature additions.",
            },
            {
              title: "Stakeholder Management",
              description:
                "I met with hospital officials and department representatives, gathered and analysed requirements from staff and users, and coordinated across departments to reconcile their needs. I demonstrated the system to hospital officials and collected their feedback.",
            },
            {
              title: "Task & Schedule Management",
              description:
                "I broke the project into phases and tasks, prioritised the work and set deadlines. I tracked progress and outstanding tasks, adjusting the plan as new requirements emerged.",
            },
            {
              title: "System Design & Development",
              description:
                "I analysed departmental workflows and helped design and develop the system, aligning user permissions with the steps involved in registering and following up on complaints.",
            },
          ],
          requirements:
            "Teams needed to see priority, status and who entered each piece of information.",
          planning:
            "I mapped registration, classification and follow-up to the access each step required.",
          implementation:
            "I built complaint management interfaces and dashboards for tracking status and performance.",
          decisions:
            "Combining role defaults with individual grants accommodated differences within the same role.",
          outcomes:
            "Manual workflows fell by 80% in the King Abdulaziz Hospital 937 system, and teams could follow complaint status more easily.",
          lessons:
            "Mapping who needs each field during analysis makes permission boundaries clearer.",
        },
        title: "937 Complaint Management System",
        description:
          "An internal platform for managing patient complaints with priority classification, status tracking, dashboards, and KPIs.",
        summary:
          "An internal platform for managing patient complaints with priority classification, status tracking, dashboards, and KPIs.",
        features: [
          "Complaint registration and priority classification",
          "Complaint status tracking",
          "Dashboards and KPI analytics",
          "Support for departments and role-based permissions",
        ],
        technologies: [
          "Node.js",
          "Express",
          "MySQL",
          "JavaScript",
          "Chart.js",
          "Tailwind CSS",
        ],
        privacyNote:
          "This system was developed for internal hospital use, so only interface screenshots are presented here.",
        proofTitle: "Project proof",
        proofDescription:
          "A professional experience certificate issued by King Abdulaziz Hospital documenting my contribution to the analysis, design, and development of the internal complaint management system.",
        proofDocumentUrl: certificatePath(experienceCertificates.complaints, "pdf"),
        screenshots: [{ src: project1NewComplaint, label: "Complaints Page" }],
        studyId: experienceCertificates.complaints.study,
        skillAreas: ["management", "systems"] as const,
        image: project1,
      },
      {
        study: {
          challenge: "Routine website updates required code changes.",
          objectives:
            "Let editors maintain services and announcements directly.",
          role: "I helped analyse, design and build the hospital CMS.",
          requirements:
            "Services, clinics and news require different fields and editor permissions.",
          planning:
            "Group pages by content type and identify shared editing tools.",
          implementation:
            "Connect editing forms to storage and render the content on the website.",
          decisions:
            "Keeping content in MySQL separate from templates simplifies updates.",
          outcomes:
            "Editors could manage pages, news and media from one dashboard without code changes.",
          lessons: "Grouping content early keeps editing forms manageable.",
        },
        title: "Hospital Website CMS - King Abdulaziz Hospital",
        description:
          "An internal content management system that allows full control over pages and information without direct code edits.",
        summary:
          "An internal CMS for managing pages, services, doctors, and news through an easy-to-use admin dashboard.",
        features: [
          "Manage site pages, services, and departments",
          "Manage doctor and clinic information",
          "Add and update news and announcements",
          "Manage media, users, and permissions",
        ],
        technologies: [
          "HTML",
          "Tailwind CSS",
          "JavaScript",
          "Node.js",
          "MySQL",
        ],
        privacyNote:
          "This system was developed for internal hospital use, so only interface screenshots are presented here.",
        proofTitle: "Project proof",
        proofDescription:
          "A professional experience certificate issued by King Abdulaziz Hospital documenting my contribution to the analysis, design, and development of the internal hospital CMS.",
        proofDocumentUrl: certificatePath(experienceCertificates.cms, "pdf"),
        studyId: experienceCertificates.cms.study,
        screenshots: [
          { src: project2Homepage, label: "Home Page" },
          { src: project2Servicepage, label: "Services Page" },
        ],
        skillAreas: ["analysis", "deployment"] as const,
        image: project2,
      },
      {
        study: {
          challenge:
            "Comparing hospitals required keeping each facility’s records separate.",
          objectives:
            "Provide a shared view of performance while isolating local records.",
          role: "I worked on connecting facility data to the comparison dashboard.",
          requirements:
            "Each site needed independent storage and comparable indicators.",
          planning: "Separate local reporting needs from the shared overview.",
          implementation:
            "Connect multiple databases to a central dashboard with charts.",
          decisions:
            "A dedicated MySQL database for each facility provides storage separation.",
          outcomes:
            "The dashboard supports side-by-side performance comparisons.",
          lessons:
            "Consistent indicator definitions make comparisons meaningful.",
        },
        title: "937 Complaint Management System - Multi-Hospital Platform",
        description:
          "An advanced centralized complaint management platform for multiple hospitals with isolated data and comparative performance dashboards.",
        summary:
          "A multi-tenant complaint platform for multiple hospitals with isolated data and comparative dashboards.",
        features: [
          "Multi-database architecture",
          "Central dashboard for aggregated analytics",
          "Cross-hospital performance comparison",
        ],
        technologies: [
          "Node.js",
          "Express.js",
          "MySQL (Multi-Database Architecture)",
          "JavaScript",
          "Chart.js",
          "Tailwind CSS",
        ],
        screenshots: [{ src: project3Homepage, label: "Home Page" }],
        image: project3,
      },
      {
        study: {
          challenge:
            "Appointments and branch metrics compete for limited screen space.",
          objectives:
            "Prototype a responsive Arabic interface for clinic management.",
          role: "I designed and built the dashboard frontend.",
          requirements:
            "Users need a quick summary followed by detailed clinic and appointment views.",
          planning:
            "Organise screens from the branch overview down to individual services.",
          implementation:
            "Build appointment and KPI components with sample data.",
          decisions:
            "Typed React components simplify connecting a future data source.",
          outcomes:
            "A working frontend prototype can be explored without live records.",
          lessons: "Prioritising information keeps smaller screens readable.",
        },
        title: "HealthFirst - Clinics Management Dashboard",
        description:
          "A professional dashboard interface for managing multi-branch clinics with clear operational data and strong UX.",
        summary:
          "A polished frontend prototype built with Next.js and TypeScript using mock data, ready to connect to a future backend or API.",
        features: [
          "KPI dashboard for clinic status",
          "UI flows for appointments, doctors, patients, and medical records",
          "Support for multiple clinics and branches",
          "Responsive design with Arabic support",
        ],
        technologies: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "React Components",
        ],
        liveDemoUrl: "https://healthfirst-next-dashboard.vercel.app/",
        githubUrl: "",
        skillAreas: ["design"] as const,
        image: project6,
      },
      {
        study: {
          challenge:
            "School trips and local events serve different discovery needs.",
          objectives:
            "Support browsing, joining and personalised recommendations.",
          role: "I contributed to the trip and event discovery experience.",
          requirements:
            "Users need to distinguish activity types before making a choice.",
          planning:
            "Map browsing, assisted discovery and joining into one journey.",
          implementation:
            "Integrate trip and event listings with intelligent assistance.",
          decisions:
            "Use Next.js for the interface and OpenAI for recommendation support.",
          outcomes:
            "Visitors can explore trips and events in a single experience.",
          lessons:
            "Clear browsing paths remain important alongside AI assistance.",
        },
        title: "Rahhal Platform",
        description:
          "A smart trips and events platform that helps users discover school trips, group journeys, and local events.",
        summary:
          "Combines a unified user experience with AI-powered recommendations and strong scalability and performance.",
        features: [
          "Discover school and group trips easily",
          "Browse and join local events",
          "Personalized recommendations and smart assistance",
          "High performance and scalable architecture",
        ],
        technologies: ["React", "TypeScript", "Next.js", "OpenAI"],
        liveDemoUrl: "https://www.rahhal.it.com/home",
        image: project4,
      },
      {
        study: {
          challenge:
            "Volunteers need to understand the next action without searching across screens.",
          objectives: "Create an accessible journey for health volunteers.",
          role: "I analysed volunteer needs and designed the interface and user flows.",
          requirements:
            "Identify which information volunteers need at each step.",
          planning: "Map navigation before detailing individual screens.",
          implementation: "Design the screens and visual hierarchy in Figma.",
          decisions:
            "Use Figma to review how screens connect before development.",
          outcomes:
            "The design won second place in the Health Volunteering Initiative.",
          lessons: "Content order helps users recognise the next action.",
        },
        title: "Health Volunteering App UI Design",
        description:
          "UI design for a volunteering app focused on healthcare volunteers with a clear and smooth user journey.",
        summary:
          "A UI/UX project focused on clarity, ease of use, and well-structured user flows.",
        features: [
          "User interface design",
          "User experience planning",
          "User flow design",
          "Accessibility and navigation considerations",
        ],
        technologies: ["Figma"],
        figmaLink:
          "https://www.figma.com/design/LtXqy1IGgJQuXGbVL7fjlj/Untitled?node-id=0-1&t=2ERT63XeeMXtkxEd-1",
        image: project5,
      },
    ],
  },
};
