export interface HomeComponentConfig {
  id: string;
  isPageHeading?: boolean;
}

export const homeConfig: { components: HomeComponentConfig[] } = {
  components: [
    { id: 'hero', isPageHeading: true },
    { id: 'metrics' },
    { id: 'products' },
    { id: 'solutions' },
    { id: 'process' },
    { id: 'about' },
  ],
};
