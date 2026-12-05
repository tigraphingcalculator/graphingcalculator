import rawPages from '../content/pages.json';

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

export const pages: ContentPage[] = rawPages;
export const guides = pages.filter((page) => page.type === 'post');
