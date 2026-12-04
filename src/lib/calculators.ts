export const calculators = {
  ti84: { title: 'TI-84 Calculator', height: 730 },
  ti30: { title: 'TI-30 Scientific Calculator', height: 700 },
  graph: { title: 'Graphing Calculator', height: 650 },
} as const;

export type CalculatorKind = keyof typeof calculators;
