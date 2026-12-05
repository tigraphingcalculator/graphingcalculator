import rawPages from '../content/pages.json';
import { calculatorLessons } from '../content/calculator-lessons';

export interface ContentPage {
  id: string;
  title: string;
  route: string;
  type: string;
  description: string;
  seoTitle: string;
  image?: string;
  html: string;
  faq?: { question: string; answer: string }[];
}

export const pages: ContentPage[] = [...rawPages, ...calculatorLessons];
export const guides = pages.filter((page) => page.type === 'post');
