import type { Lang } from '../i18n/ui';

export interface CpStat {
  value: string;
  label: string;
  detail: string;
}

export const cpStats: Record<Lang, CpStat[]> = {
  en: [
    {
      value: 'Top 25',
      label: 'JCPC — Jordan Collegiate Programming Contest',
      detail: 'National finals, 2025',
    },
    {
      value: '3rd place',
      label: 'IEEE Cup',
      detail: '2024',
    },
    {
      value: '600+',
      label: 'Problems solved',
      detail: 'Codeforces and other platforms',
    },
    {
      value: '6th',
      label: 'University of Jordan local ranking',
      detail: '2024 — up from 7th in 2022',
    },
  ],
  ar: [
    {
      value: 'أفضل 25',
      label: 'JCPC — مسابقة الأردن الجامعية للبرمجة',
      detail: 'التصفيات الوطنية، 2025',
    },
    {
      value: 'المركز الثالث',
      label: 'كأس IEEE',
      detail: '2024',
    },
    {
      value: '+600',
      label: 'مسألة محلولة',
      detail: 'على Codeforces ومنصات أخرى',
    },
    {
      value: 'السادس',
      label: 'الترتيب المحلي في الجامعة الأردنية',
      detail: '2024 — بعد السابع في 2022',
    },
  ],
};
