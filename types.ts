
import type { ReactNode } from 'react';

export interface CTA {
  text: string;
  type: 'primary' | 'secondary';
  link: string;
}

export interface Feature {
  title: string;
  description: string;
  // FIX: Use ReactNode type directly.
  visual?: ReactNode;
}

export type CompetitiveEdgeType = 'table' | 'timeline' | 'barchart' | 'pros_cons' | 'speedometer' | 'checklist' | 'infographic' | 'price_icons' | 'ecosystem_map' | 'res_timeline' | 'dual_infographic';

export interface CompetitiveEdge {
  type: CompetitiveEdgeType;
  title: string;
  description: string;
  data: any;
}

export interface UseCase {
  title: string;
  description: string;
  visual?: string; // image url or identifier
}

export interface TechSpec {
  title: string;
  content: string;
}

export interface PageData {
  id: number;
  slug: string;
  name: string;
  isHub?: boolean;

  hero: {
    title: string;
    subtitle: string;
    // FIX: Use ReactNode type directly.
    stats: { icon: ReactNode; text: string }[];
    ctas: CTA[];
    backgroundStyle: string;
    backgroundClass?: string;
  };
  
  productGrid?: {
    title: string;
    products: { name: string; slug: string; description: string }[];
  };

  features: {
    title: string;
    grid: Feature[];
  };

  competitiveEdge: CompetitiveEdge;

  useCases: {
    title: string;
    type: 'carousel' | 'tabs' | 'stack' | 'walkthroughs' | 'grid';
    items: UseCase[];
  };

  techSpecs: {
    title: string;
    type: 'accordion';
    items: TechSpec[];
  };

  ctaFooter: {
    text: string;
    linkText: string;
    link: string;
  };
}
