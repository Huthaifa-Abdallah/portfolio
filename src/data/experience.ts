import type { Lang } from '../i18n/ui';

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  location: string;
  bullets: string[];
  /** Highlights the timeline marker with the accent color. */
  current?: boolean;
  /** Skill chips rendered on the featured entry. */
  tags?: string[];
}

/**
 * NOTE on the Amazon entry: intentionally high-level and non-confidential.
 * No internal system names, no team specifics, no numbers that aren't public.
 */
export const experience: Record<Lang, ExperienceEntry[]> = {
  en: [
    {
      role: 'Software Development Intern',
      org: 'Amazon — Payments',
      period: 'Apr 2026 – Present',
      location: 'Amman, Jordan',
      current: true,
      tags: ['Production systems', 'Feature flags', 'Observability', 'Code review'],
      bullets: [
        'Contribute production code to payment-processing systems that handle real customer transactions.',
        'Ship changes behind feature flags with gradual, monitored rollouts.',
        'Instrument code with metrics, dashboards, and alarms so regressions surface before customers notice them.',
        'Review code and get reviewed daily — reading production code is half the learning.',
      ],
    },
    {
      role: 'Technical Team Leader & Problem Author',
      org: 'IEEE Computer Society — University of Jordan',
      period: 'Sep 2025 – Present',
      location: 'Amman, Jordan',
      bullets: [
        'Lead the technical team behind contests and workshops for 100+ students.',
        'Authored and validated contest problems end-to-end — design, test data, editorial — for Code Escape 2024.',
        "Mentor members in data structures, algorithms, and backend fundamentals; contribute to the chapter's management-system backend.",
      ],
    },
    {
      role: 'Problem Solving Coach',
      org: 'ACM Student Chapter — University of Jordan',
      period: 'Sep 2023 – Present',
      location: 'Amman, Jordan',
      bullets: [
        'Coach students on algorithm and data-structure fundamentals through mock contests and post-contest analysis.',
      ],
    },
  ],
  ar: [
    {
      role: 'متدرّب تطوير برمجيات',
      org: 'Amazon — المدفوعات',
      period: 'نيسان 2026 – الآن',
      location: 'عمّان، الأردن',
      current: true,
      tags: ['أنظمة إنتاجية', 'Feature flags', 'المراقبة والقياس', 'مراجعة الكود'],
      bullets: [
        'أكتب كودًا إنتاجيًا في أنظمة معالجة المدفوعات التي تتعامل مع معاملات حقيقية للعملاء.',
        'أُطلق التغييرات خلف feature flags بطرحٍ تدريجيّ مُراقَب.',
        'أُزوّد الكود بالمقاييس ولوحات المتابعة والإنذارات كي تظهر الأخطاء قبل أن يلحظها العملاء.',
        'أُراجع الكود ويُراجَع كودي يوميًا — قراءة كود الإنتاج نصفُ التعلّم.',
      ],
    },
    {
      role: 'قائد الفريق التقني ومُعِدّ مسائل',
      org: 'جمعية IEEE لعلوم الحاسوب — الجامعة الأردنية',
      period: 'أيلول 2025 – الآن',
      location: 'عمّان، الأردن',
      bullets: [
        'أقود الفريق التقني المسؤول عن مسابقات وورشات لأكثر من 100 طالب.',
        'أعددتُ مسائل مسابقة Code Escape 2024 وتحققتُ منها من البداية إلى النهاية — تصميمًا وبيانات اختبار وشرحًا للحلول.',
        'أوجّه الأعضاء في هياكل البيانات والخوارزميات وأساسيات الأنظمة الخلفية، وأساهم في تطوير النظام الخلفي لإدارة الفرع.',
      ],
    },
    {
      role: 'مدرّب حلّ مسائل',
      org: 'فرع ACM الطلابي — الجامعة الأردنية',
      period: 'أيلول 2023 – الآن',
      location: 'عمّان، الأردن',
      bullets: [
        'أدرّب الطلبة على أساسيات الخوارزميات وهياكل البيانات عبر مسابقات تجريبية وتحليل ما بعد المسابقة.',
      ],
    },
  ],
};
