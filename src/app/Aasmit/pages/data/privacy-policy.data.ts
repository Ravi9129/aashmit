import { SITE_CONFIG } from '@shared/data/site.config';
import { StoreDetails } from '@shared/models/store-details.model';
import { PolicyContent } from '@pages/models/policy.model';

const { brandName } = SITE_CONFIG;

/** Draft text. Have it reviewed by a legal adviser before going live. */
export const privacyPolicy = ({
  address,
  legalName,
  supportEmail,
}: StoreDetails): PolicyContent => ({
  title: 'Privacy policy',
  updatedOn: '2026-12-21',
  intro: `This policy explains what personal data ${brandName}${legalName && `, run by ${legalName},`} collects when you use this website, why we need it and the choices you have.`,
  sections: [
    {
      id: 'data-we-collect',
      heading: 'Data we collect',
      paragraphs: ['We collect only what we need to run the store:'],
      points: [
        'Contact details you give us, such as your name, phone number, email and delivery address.',
        'Order details, including products, amounts, returns and messages to our support team.',
        'Payment status from our payment provider. We do not store your full card number, CVV or UPI PIN.',
        'Basic technical data, such as browser type and pages viewed, to keep the site working and secure.',
      ],
    },
    {
      id: 'how-we-use-data',
      heading: 'How we use it',
      paragraphs: ['We use your data to:'],
      points: [
        'Deliver orders, handle returns and send updates about them.',
        'Answer your questions and solve problems.',
        'Prevent fraud and keep accounts safe.',
        'Send offers, only if you have agreed to receive them. You can stop them at any time.',
        'Meet legal and tax requirements.',
      ],
    },
    {
      id: 'browser-storage',
      heading: 'Cookies and browser storage',
      paragraphs: [
        'We save your bag and wishlist in your own browser so they are still there when you come back. Clearing your browser data removes them.',
        'If we add cookies for analytics or advertising, we will ask for your permission where the law requires it.',
      ],
    },
    {
      id: 'sharing',
      heading: 'Who we share it with',
      paragraphs: [
        'We share only what is needed with courier companies, payment providers and the technology services that run our store. They may use it only to provide that service.',
        'We may also share data when the law requires it. We do not sell your personal data.',
      ],
    },
    {
      id: 'storage-and-security',
      heading: 'Storage and security',
      paragraphs: [
        'We keep order records for as long as tax and other laws require, and delete or anonymise data we no longer need.',
        'We use reasonable technical and organisational measures to protect your data. No online service can promise complete security, so please keep your password private.',
      ],
    },
    {
      id: 'your-rights',
      heading: 'Your rights',
      paragraphs: [
        'You can ask to see, correct or delete your personal data, or withdraw a permission you gave earlier. Some records must be kept by law even after such a request.',
        `Write to ${supportEmail || 'us'} and we will reply after confirming that the request comes from you.`,
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      paragraphs: [
        'This store is meant for adults. Anyone under 18 should use it with a parent or guardian.',
      ],
    },
    {
      id: 'contact',
      heading: 'Changes and contact',
      paragraphs: [
        'If we change this policy, we will post the new version here with a new date.',
        `Questions or complaints: ${supportEmail && `${supportEmail}, or `}write to ${[legalName || brandName, address].filter(Boolean).join(', ')}.`,
      ],
    },
  ],
});
