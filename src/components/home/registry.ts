import type { PageContent } from '@/lib/content';
import CompanyOverview from './CompanyOverview.astro';
import HeroSection from './HeroSection.astro';
import MetricsStrip from './MetricsStrip.astro';
import ProductCategoryShowcase from './ProductCategoryShowcase.astro';
import RAndDProcess from './RAndDProcess.astro';
import SolutionShowcase from './SolutionShowcase.astro';

export type HomeComponent = (props: { page: PageContent }) => unknown;

export const homeComponents: Record<string, HomeComponent> = {
  hero: HeroSection,
  metrics: MetricsStrip,
  products: ProductCategoryShowcase,
  solutions: SolutionShowcase,
  process: RAndDProcess,
  about: CompanyOverview,
};
