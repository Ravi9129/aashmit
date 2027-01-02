import { rupees } from '@shared/utils/rupees';
import { StoreDetails } from '@shared/models/store-details.model';
import { StorePolicy } from '@master/models/marketplace-settings.model';
import { FaqTopic } from '../models/faq.model';

export const faqTopics = (
  { freeShippingAbove, returnWindowDays }: StorePolicy,
  { supportEmail }: StoreDetails,
): FaqTopic[] => [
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
          'Yes, for most products. Checkout shows it when it is possible for your bag. You can pay the courier in cash or by UPI.',
      },
      {
        question: 'Can I change or cancel my order?',
        answer:
          'You can cancel until the order is shipped, and change the address or the note for the courier until it is packed. Open it in Your orders. After delivery, please use a return instead.',
      },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping',
    items: [
      {
        question: 'How much is shipping?',
        answer: `Shipping is free on orders above ${rupees(freeShippingAbove)}. For smaller orders, the charge is shown at checkout.`,
      },
      {
        question: 'When will my order arrive?',
        answer:
          'Open the order in Your orders to follow each step. The courier name and tracking number appear there when it is shipped.',
      },
      {
        question: 'My order is late. What should I do?',
        answer: `Check the tracking in Your orders first. If nothing has moved for some days, write to ${supportEmail || 'us'} with your order number and we will follow up with the courier.`,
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
