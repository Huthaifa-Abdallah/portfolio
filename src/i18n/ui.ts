export const languages = {
  en: 'English',
  ar: 'العربية',
} as const;

export const defaultLang = 'en' as const;

export const ui = {
  en: {
    'site.title': 'Huthifa Tabanjah — Software Engineer',
    'site.description':
      'Software development intern at Amazon (Payments), competitive programmer, and backend developer. I build systems where correctness is non-negotiable.',
    'nav.skipToContent': 'Skip to content',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.cp': 'Competitive Programming',
    'nav.writing': 'Writing',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'theme.toggle': 'Toggle dark mode',
    'lang.switch': 'العربية',
    'lang.switchHreflang': 'ar',
    'hero.eyebrow': "Hi, I'm Huthifa Tabanjah.",
    'hero.headline.1': 'Amazon Payments intern.',
    'hero.headline.2': 'Competitive programmer.',
    'hero.headline.3': 'CS student.',
    'hero.sub':
      'I like problems where correctness is non-negotiable — a production payment flow, or a contest problem with one hidden edge case.',
    'hero.cta.projects': 'See my work',
    'hero.cta.cv': 'Download CV',
    'section.experience': 'Experience',
    'flow.title': 'How a change ships in payments',
    'flow.toggleHint': 'Flip the flag',
    'flow.node.request': 'Request',
    'flow.node.validate': 'Validate',
    'flow.node.authorize': 'Authorize',
    'flow.node.record': 'Record',
    'flow.node.newpath': 'New path',
    'flow.caption.off':
      'Flag off — traffic takes the proven path.',
    'flow.caption.on':
      'Flag on — traffic ramps onto the new path while metrics and alarms watch for regressions.',
    'section.projects': 'Projects',
    'section.cp': 'Competitive Programming',
    'section.writing': 'Writing',
    'section.contact': 'Contact',
    'footer.builtWith': 'Built with Astro + Tailwind. No trackers.',
    'footer.rights': 'Huthifa Tabanjah',
    'a11y.github': 'GitHub profile',
    'a11y.linkedin': 'LinkedIn profile',
    'a11y.email': 'Send me an email',
  },
  ar: {
    'site.title': 'حذيفة طبنجة — مهندس برمجيات',
    'site.description':
      'متدرّب تطوير برمجيات في Amazon (قسم المدفوعات)، ومبرمج تنافسي، ومطوّر أنظمة خلفية. أبني أنظمة لا تحتمل الخطأ.',
    'nav.skipToContent': 'تخطَّ إلى المحتوى',
    'nav.experience': 'الخبرة',
    'nav.projects': 'المشاريع',
    'nav.cp': 'البرمجة التنافسية',
    'nav.writing': 'كتابات',
    'nav.contact': 'تواصل',
    'nav.menu': 'القائمة',
    'theme.toggle': 'تبديل الوضع الداكن',
    'lang.switch': 'English',
    'lang.switchHreflang': 'en',
    'hero.eyebrow': 'أهلًا، أنا حذيفة طبنجة.',
    'hero.headline.1': 'متدرّب في Amazon Payments.',
    'hero.headline.2': 'مبرمج تنافسي.',
    'hero.headline.3': 'طالب علوم حاسوب.',
    'hero.sub':
      'أنجذب إلى المسائل التي لا تحتمل الخطأ — تدفّق دفع في بيئة الإنتاج، أو مسألة برمجية تُخفي حالة حدّية واحدة.',
    'hero.cta.projects': 'استعرض أعمالي',
    'hero.cta.cv': 'حمّل السيرة الذاتية',
    'section.experience': 'الخبرة',
    'flow.title': 'كيف يصل التغيير إلى الإنتاج في أنظمة الدفع',
    'flow.toggleHint': 'جرّب التفعيل',
    'flow.node.request': 'طلب',
    'flow.node.validate': 'تحقّق',
    'flow.node.authorize': 'تفويض',
    'flow.node.record': 'تسجيل',
    'flow.node.newpath': 'المسار الجديد',
    'flow.caption.off': 'قبل التفعيل — تسلك الحركةُ المسارَ المجرّب.',
    'flow.caption.on':
      'بعد التفعيل — تنتقل الحركة تدريجيًا إلى المسار الجديد تحت مراقبة المقاييس والإنذارات.',
    'section.projects': 'المشاريع',
    'section.cp': 'البرمجة التنافسية',
    'section.writing': 'كتابات',
    'section.contact': 'تواصل',
    'footer.builtWith': 'بُني بـ Astro و Tailwind. بلا مُتتبِّعات.',
    'footer.rights': 'حذيفة طبنجة',
    'a11y.github': 'حسابي على GitHub',
    'a11y.linkedin': 'حسابي على LinkedIn',
    'a11y.email': 'راسلني عبر البريد',
  },
} as const;

export type Lang = keyof typeof ui;
export type UiKey = keyof (typeof ui)[typeof defaultLang];
