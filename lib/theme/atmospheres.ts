export type AtmosphereKey = 'sage' | 'ocean' | 'terracotta' | 'lavender' | 'amber' | 'slate';

export interface AtmosphereConfig {
  key: AtmosphereKey;
  label: string;
  accent: string;
  badgeClass: string;
  pillClass: string;
  cardBgClass: string;
  cardBorderHoverClass: string;
  subtleBgClass: string;
  textClass: string;
  borderClass: string;
  dotColor: string;
}

export const ATMOSPHERES: Record<AtmosphereKey, AtmosphereConfig> = {
  sage: {
    key: 'sage',
    label: 'Muted Sage',
    accent: '#3B7A57',
    badgeClass: 'bg-[#EEF4F0] dark:bg-[#17241C] border-[#CFE0D3] dark:border-[#263A2D] text-[#2D6344] dark:text-[#7EC296]',
    pillClass: 'bg-[#EEF4F0] dark:bg-[#17241C] text-[#2D6344] dark:text-[#7EC296] border-[#CFE0D3] dark:border-[#263A2D]',
    cardBgClass: 'hover:bg-[#FAFDFB] dark:hover:bg-[#141B17]',
    cardBorderHoverClass: 'hover:border-[#CFE0D3] dark:hover:border-[#2D4535]',
    subtleBgClass: 'bg-[#EEF4F0] dark:bg-[#17241C]',
    textClass: 'text-[#2D6344] dark:text-[#7EC296]',
    borderClass: 'border-[#CFE0D3] dark:border-[#263A2D]',
    dotColor: '#3B7A57',
  },
  ocean: {
    key: 'ocean',
    label: 'Dusty Ocean',
    accent: '#2B5E85',
    badgeClass: 'bg-[#EFF4F9] dark:bg-[#152230] border-[#CFDFED] dark:border-[#23384F] text-[#295B82] dark:text-[#7BAFDC]',
    pillClass: 'bg-[#EFF4F9] dark:bg-[#152230] text-[#295B82] dark:text-[#7BAFDC] border-[#CFDFED] dark:border-[#23384F]',
    cardBgClass: 'hover:bg-[#F9FBFE] dark:hover:bg-[#131B24]',
    cardBorderHoverClass: 'hover:border-[#CFDFED] dark:hover:border-[#294562]',
    subtleBgClass: 'bg-[#EFF4F9] dark:bg-[#152230]',
    textClass: 'text-[#295B82] dark:text-[#7BAFDC]',
    borderClass: 'border-[#CFDFED] dark:border-[#23384F]',
    dotColor: '#2B5E85',
  },
  terracotta: {
    key: 'terracotta',
    label: 'Warm Terracotta',
    accent: '#A64B2A',
    badgeClass: 'bg-[#FAF2EC] dark:bg-[#2B1D18] border-[#F3DACF] dark:border-[#452D24] text-[#A14828] dark:text-[#E58768]',
    pillClass: 'bg-[#FAF2EC] dark:bg-[#2B1D18] text-[#A14828] dark:text-[#E58768] border-[#F3DACF] dark:border-[#452D24]',
    cardBgClass: 'hover:bg-[#FDF9F7] dark:hover:bg-[#211612]',
    cardBorderHoverClass: 'hover:border-[#F3DACF] dark:hover:border-[#54362A]',
    subtleBgClass: 'bg-[#FAF2EC] dark:bg-[#2B1D18]',
    textClass: 'text-[#A14828] dark:text-[#E58768]',
    borderClass: 'border-[#F3DACF] dark:border-[#452D24]',
    dotColor: '#A64B2A',
  },
  lavender: {
    key: 'lavender',
    label: 'Muted Lavender',
    accent: '#6A5285',
    badgeClass: 'bg-[#F4F1F8] dark:bg-[#221C2B] border-[#DFD7E9] dark:border-[#382C46] text-[#5A4872] dark:text-[#BAA0DC]',
    pillClass: 'bg-[#F4F1F8] dark:bg-[#221C2B] text-[#5A4872] dark:text-[#BAA0DC] border-[#DFD7E9] dark:border-[#382C46]',
    cardBgClass: 'hover:bg-[#FAF9FD] dark:hover:bg-[#1B1622]',
    cardBorderHoverClass: 'hover:border-[#DFD7E9] dark:hover:border-[#463658]',
    subtleBgClass: 'bg-[#F4F1F8] dark:bg-[#221C2B]',
    textClass: 'text-[#5A4872] dark:text-[#BAA0DC]',
    borderClass: 'border-[#DFD7E9] dark:border-[#382C46]',
    dotColor: '#6A5285',
  },
  amber: {
    key: 'amber',
    label: 'Warm Amber',
    accent: '#8A692B',
    badgeClass: 'bg-[#F8F3E9] dark:bg-[#242016] border-[#E9DEC5] dark:border-[#3C3524] text-[#7D612A] dark:text-[#DCBD7A]',
    pillClass: 'bg-[#F8F3E9] dark:bg-[#242016] text-[#7D612A] dark:text-[#DCBD7A] border-[#E9DEC5] dark:border-[#3C3524]',
    cardBgClass: 'hover:bg-[#FDFBF7] dark:hover:bg-[#1E1911]',
    cardBorderHoverClass: 'hover:border-[#E9DEC5] dark:hover:border-[#4D422C]',
    subtleBgClass: 'bg-[#F8F3E9] dark:bg-[#242016]',
    textClass: 'text-[#7D612A] dark:text-[#DCBD7A]',
    borderClass: 'border-[#E9DEC5] dark:border-[#3C3524]',
    dotColor: '#8A692B',
  },
  slate: {
    key: 'slate',
    label: 'Architectural Slate',
    accent: '#475569',
    badgeClass: 'bg-[#F1F3F6] dark:bg-[#1D212A] border-[#DCE0E7] dark:border-[#2C3341] text-[#374151] dark:text-[#9DA7B8]',
    pillClass: 'bg-[#F1F3F6] dark:bg-[#1D212A] text-[#374151] dark:text-[#9DA7B8] border-[#DCE0E7] dark:border-[#2C3341]',
    cardBgClass: 'hover:bg-[#F8F9FB] dark:hover:bg-[#181B22]',
    cardBorderHoverClass: 'hover:border-[#DCE0E7] dark:hover:border-[#374052]',
    subtleBgClass: 'bg-[#F1F3F6] dark:bg-[#1D212A]',
    textClass: 'text-[#374151] dark:text-[#9DA7B8]',
    borderClass: 'border-[#DCE0E7] dark:border-[#2C3341]',
    dotColor: '#475569',
  },
};

/**
 * Resolves atmosphere for any project based on explicit setting or semantic slug heuristics
 */
export function getProjectAtmosphere(atmosphere?: string, slug?: string): AtmosphereConfig {
  if (atmosphere && atmosphere in ATMOSPHERES) {
    return ATMOSPHERES[atmosphere as AtmosphereKey];
  }

  // Heuristics based on project slug / name keywords
  const s = (slug || '').toLowerCase();
  if (s.includes('edtech') || s.includes('education') || s.includes('health') || s.includes('smart-education')) {
    return ATMOSPHERES.sage;
  }
  if (s.includes('booking') || s.includes('club') || s.includes('resort') || s.includes('nexus')) {
    return ATMOSPHERES.ocean;
  }
  if (s.includes('accounting') || s.includes('erp') || s.includes('corporate') || s.includes('finance')) {
    return ATMOSPHERES.terracotta;
  }
  if (s.includes('voice') || s.includes('ai') || s.includes('agent') || s.includes('assistant')) {
    return ATMOSPHERES.lavender;
  }
  if (s.includes('infolook') || s.includes('agency') || s.includes('marketing') || s.includes('brand')) {
    return ATMOSPHERES.amber;
  }

  return ATMOSPHERES.slate;
}
