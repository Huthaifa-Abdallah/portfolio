import type { Lang } from '../i18n/ui';
import { SITE } from '../site.config';

export interface Project {
  name: string;
  year: string;
  problem: string;
  approach: string;
  stack: string[];
  outcome: string;
  /** Repo URL. Defaults to the GitHub profile until per-project repos are public. */
  link: string;
}

export const projects: Record<Lang, Project[]> = {
  en: [
    {
      name: 'IEEE CS UJ — Chapter Backend',
      year: '2025 – Present',
      problem:
        'A student chapter serving hundreds of members needed one backend for its people, events, and workflows — reliable enough that volunteers could build on it.',
      approach:
        'RESTful CRUD APIs in ASP.NET Core, structured with Clean Architecture: SOLID boundaries, dependency injection, and the repository pattern. Consistent input validation and standardized error responses on every endpoint.',
      stack: ['ASP.NET Core', 'C#', 'SQL Server', 'Entity Framework'],
      outcome:
        'A SQL Server schema serving 200+ users, with key queries optimized for the chapter’s workflows. Still in production, still growing.',
      link: SITE.github,
    },
    {
      name: 'E-Commerce Application',
      year: '2024',
      problem:
        'A store is only as good as its boring parts: catalog, cart, and orders have to stay consistent with each other through every purchase.',
      approach:
        'Full-stack PHP with secure input handling throughout. A normalized MySQL schema (8+ tables) models products, carts, and orders; deliberate SQL handles relationships and reporting without ORM magic.',
      stack: ['PHP', 'MySQL', 'HTML/CSS'],
      outcome:
        'A complete browse → cart → order flow with data integrity at every step, and a schema I could defend table by table.',
      link: SITE.github,
    },
    {
      name: 'Banking System',
      year: '2023',
      problem:
        'Accounts and transactions punish sloppiness: one missed edge case and the ledger lies.',
      approach:
        'C++ with real OOP design — inheritance and polymorphism where they earn their keep — and STL collections. Separate account, transaction, and reporting modules; input validation and edge-case handling everywhere.',
      stack: ['C++', 'STL', 'OOP'],
      outcome:
        'A correct command-line banking core, and the project that taught me to distrust every input. Foreshadowing, in hindsight.',
      link: SITE.github,
    },
  ],
  ar: [
    {
      name: 'الواجهة الخلفية لفرع IEEE CS — الجامعة الأردنية',
      year: '2025 – الآن',
      problem:
        'فرعٌ طلابي يخدم مئات الأعضاء كان بحاجة إلى نظام خلفي واحد لإدارة أعضائه وفعالياته وسير عمله — بموثوقية تسمح للمتطوعين بالبناء فوقه.',
      approach:
        'واجهات REST برمجية (CRUD) بـ ASP.NET Core وفق Clean Architecture: حدود SOLID واضحة، وحقن التبعيات، ونمط المستودع. تحقّق موحّد من المدخلات واستجابات أخطاء قياسية في كل نقطة وصول.',
      stack: ['ASP.NET Core', 'C#', 'SQL Server', 'Entity Framework'],
      outcome:
        'مخطط قاعدة بيانات SQL Server يخدم أكثر من 200 مستخدم، مع استعلامات محورية مُحسّنة لسير عمل الفرع. ما يزال يعمل ويتوسع.',
      link: SITE.github,
    },
    {
      name: 'تطبيق تجارة إلكترونية',
      year: '2024',
      problem:
        'قيمة المتجر في أجزائه «المملة»: الكتالوج والسلة والطلبات يجب أن تبقى متسقة فيما بينها في كل عملية شراء.',
      approach:
        'تطبيق PHP متكامل مع معالجة آمنة للمدخلات. مخطط MySQL مُنسَّق (أكثر من 8 جداول) يمثّل المنتجات والسلال والطلبات، مع استعلامات SQL مدروسة للعلاقات والتقارير.',
      stack: ['PHP', 'MySQL', 'HTML/CSS'],
      outcome:
        'مسار شراء كامل — تصفّح ← سلة ← طلب — مع سلامة البيانات في كل خطوة، ومخطط أستطيع الدفاع عنه جدولًا جدولًا.',
      link: SITE.github,
    },
    {
      name: 'نظام مصرفي',
      year: '2023',
      problem:
        'الحسابات والمعاملات لا تغفر الإهمال: حالة حدّية واحدة مُهمَلة وتصبح الأرقام كاذبة.',
      approach:
        'تصميم كائني التوجه بـ ++C — وراثة وتعدّد أشكال حيث تستحق فعلًا — مع حاويات STL. وحدات منفصلة للحسابات والمعاملات والتقارير، وتحقّق من المدخلات ومعالجة للحالات الحدّية في كل مكان.',
      stack: ['C++', 'STL', 'OOP'],
      outcome:
        'نواة مصرفية صحيحة تعمل من سطر الأوامر، والمشروع الذي علّمني ألّا أثق بأي مُدخَل. وكان ذلك تمهيدًا لما بعده كما اتضح لاحقًا.',
      link: SITE.github,
    },
  ],
};
