export interface CafePlanningTool {
  id: string;
  title: string;
  href: string;
  description: string;
  icon: 'calculator' | 'matcher' | 'packages' | 'bundles';
}

export const CAFE_PLANNING_TOOLS: CafePlanningTool[];
