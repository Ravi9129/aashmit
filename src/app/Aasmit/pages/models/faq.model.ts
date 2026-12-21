export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqTopic {
  /** Used in links such as /faq#returns. */
  id: string;
  title: string;
  items: FaqItem[];
}
