export type SchemaNode = Record<string, unknown>;

export function calculatorSchema(origin: URL, route: string): SchemaNode[] {
  const names: Record<string, [string, string]> = {
    '/': ['/', 'TI-84 Calculator'],
    '/ti-84-calc/': ['/', 'TI-84 Calculator'],
    '/ti-30-calculator/': ['/ti-30-calculator/', 'TI-30XS MultiView Calculator'],
    '/graphing-calculator/': ['/graphing-calculator/', 'Online Graphing Calculator'],
  };
  const tool = names[route];
  if (!tool) return [];
  const url = new URL(tool[0], origin).href;
  return [
    {
      '@type': 'WebApplication',
      '@id': url + '#calculator',
      name: tool[1],
      url,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any operating system with a modern web browser',
      browserRequirements: 'JavaScript enabled',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      publisher: { '@id': new URL('/#organization', origin).href },
    },
  ];
}
