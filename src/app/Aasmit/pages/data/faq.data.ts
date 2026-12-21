import { SITE_CONFIG } from '@shared/data/site.config';
import { FaqTopic } from '../models/faq.model';

const { freeShippingAbove, returnWindowDays, supportEmail } = SITE_CONFIG;

export const FAQ_TOPICS: FaqTopic[] = [
  {
    id: 'orders',
    title: 'Orders and payment',
    items: [
      {
        question: 'How do I place an order?',
        answer:
          'Add the products you like to your bag, open the bag and go to checkout. You will see the full amount, including any shipping charge, before you pay.',
      },
      {
        question: 'Can I pay cash on delivery?',
        answer:
          'Yes, where our courier partner supports it. Checkout shows cash on delivery only if it is available for your PIN code.',
      },
      {
        question: 'Can I change or cancel my order?',
        answer: `You can cancel until the order is shipped. Write to ${supportEmail} with your order number. After shipping, please use a return instead.`,
      },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping',
    items: [
      {
        question: 'How much is shipping?',
        answer: `Shipping is free on orders above ₹${freeShippingAbove}. For smaller orders, the charge is shown at checkout.`,
      },
      {
        question: 'When will my order arrive?',
        answer:
          'Checkout shows an estimated date for your PIN code. We send a tracking link as soon as the order leaves us.',
      },
      {
        question: 'My order is late. What should I do?',
        answer: `Check the tracking link first. If the date has passed, write to ${supportEmail} with your order number and we will follow up with the courier.`,
      },
    ],
  },
  {
    id: 'returns',
    title: 'Returns and exchanges',
    items: [
      {
        question: 'What is the return window?',
        answer: `You can ask for a return or exchange within ${returnWindowDays} days of delivery. Products must be unused, unwashed and have their tags on.`,
      },
      {
        question: 'Can I return jewellery?',
        answer:
          'Yes, in its original packaging. For hygiene reasons, earrings can be returned only if they arrive damaged or are not what you ordered.',
      },
      {
        question: 'When will I get my refund?',
        answer:
          'We start the refund after the returned product passes a quality check. Your bank or payment provider decides how soon it shows in your account.',
      },
    ],
  },
  {
    id: 'products',
    title: 'Sizing and care',
    items: [
      {
        question: 'How do I find my size?',
        answer:
          'Compare the product measurements with something you already own and like the fit of. If you are between two sizes, choose the larger one for a relaxed fit.',
      },
      {
        question: 'Is the jewellery real gold?',
        answer:
          'No. Our jewellery is artificial (fashion) jewellery. The materials and finish are listed with each product.',
      },
      {
        question: 'How do I look after artificial jewellery?',
        answer:
          'Put it on after perfume and lotion, keep it away from water, wipe it with a soft dry cloth and store each piece in its own pouch.',
      },
    ],
  },
];
