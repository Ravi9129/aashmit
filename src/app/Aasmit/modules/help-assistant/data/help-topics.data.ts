import { HelpTopic } from '../models/help-answer.model';

/** The first topic with a matching word wins, so the more special ones come first. */
export const HELP_TOPICS: HelpTopic[] = [
  {
    id: 'refund',
    label: 'Where is my refund?',
    words: ['refund', 'money back', 'paisa wapas', 'paise wapas'],
  },
  {
    id: 'return',
    label: 'Return or exchange',
    words: ['return', 'exchange', 'replace', 'damaged', 'wapas', 'badal', 'kharab'],
  },
  {
    id: 'receipt',
    label: 'Get a receipt',
    words: ['receipt', 'recipt', 'bill', 'invoice', 'rasid', 'raseed'],
  },
  {
    id: 'cancel',
    label: 'Cancel or change an order',
    words: ['cancel', 'change', 'wrong address', 'radd', 'address'],
  },
  {
    id: 'size',
    label: 'Find my size',
    words: ['size', 'fit', 'measure', 'naap', 'chhota', 'bada'],
  },
  {
    id: 'payment',
    label: 'Ways to pay',
    words: ['pay', 'cod', 'cash', 'upi', 'card', 'wallet', 'bhugtan'],
  },
  {
    id: 'offers',
    label: 'Offers and coupons',
    words: ['offer', 'coupon', 'discount', 'sale', 'chhoot', 'sasta'],
  },
  {
    id: 'track',
    label: 'Where is my order?',
    words: ['order', 'track', 'where', 'late', 'kahan', 'kab', 'status'],
  },
  {
    id: 'delivery',
    label: 'Delivery time and cost',
    words: ['deliver', 'shipping', 'pin', 'days', 'kitne din'],
  },
  {
    id: 'person',
    label: 'Talk to a person',
    words: ['person', 'human', 'agent', 'call', 'support', 'contact', 'baat', 'help', 'madad'],
  },
];
