import { rupees } from '@shared/utils/rupees';
import { StorePolicy } from '@master/models/marketplace-settings.model';
import { SITE_CONFIG } from '@shared/data/site.config';
import { StoreDetails } from '@shared/models/store-details.model';
import { PolicyContent } from '@pages/models/policy.model';

const { brandName } = SITE_CONFIG;

/** Draft text. Have it reviewed by a legal adviser before going live. */
export const termsConditions = (
  { freeShippingAbove, returnWindowDays }: StorePolicy,
  { address, jurisdictionCity, legalName, supportEmail }: StoreDetails,
): PolicyContent => ({
  title: 'Terms and conditions',
  updatedOn: '2026-12-21',
  intro: `These terms apply when you use this website or buy from ${brandName}${legalName && `, run by ${legalName}`}. By placing an order you agree to them.`,
  sections: [
    {
      id: 'using-the-site',
      heading: 'Using the site',
      paragraphs: [
        'You must be 18 or older to place an order, or use the site with a parent or guardian. Please give correct contact and delivery details.',
        'Do not misuse the site, try to access other accounts or copy content for commercial use.',
      ],
    },
    {
      id: 'products-and-prices',
      heading: 'Products and prices',
      paragraphs: [
        'Prices are in Indian rupees and include applicable taxes unless we say otherwise. Shipping charges, if any, are shown before you pay.',
        'Our jewellery is artificial (fashion) jewellery and is not made of solid gold, silver or natural gemstones unless a product page says so.',
        'Colours can look slightly different on different screens.',
      ],
    },
    {
      id: 'orders-and-payment',
      heading: 'Orders and payment',
      paragraphs: [
        'Your order is accepted when we send a shipping confirmation. We may cancel an order if a product is out of stock, the price was clearly wrong or we suspect fraud. In that case we refund any amount you paid.',
      ],
    },
    {
      id: 'shipping',
      heading: 'Shipping',
      paragraphs: [
        `Shipping is free on orders above ${rupees(freeShippingAbove)}. Delivery dates are estimates and can change because of weather, holidays or courier delays.`,
      ],
    },
    {
      id: 'returns-and-refunds',
      heading: 'Returns and refunds',
      paragraphs: [
        `You can ask for a return or exchange within ${returnWindowDays} days of delivery, if:`,
      ],
      points: [
        'The product is unused, unwashed and has its original tags and packaging.',
        'Earrings are returned only because they are damaged or not what you ordered.',
        'For a damaged or wrong product, you send us a photo so we can check it quickly.',
      ],
    },
    {
      id: 'offers',
      heading: 'Offers',
      paragraphs: [
        'Offers can have their own conditions and end dates. Unless we say otherwise, two offers cannot be used on the same order.',
      ],
    },
    {
      id: 'content',
      heading: 'Our content',
      paragraphs: [
        `The ${brandName} name, logo, designs, pictures and text belong to us or our partners. Please ask before using them.`,
      ],
    },
    {
      id: 'responsibility',
      heading: 'Our responsibility',
      paragraphs: [
        'We are responsible for supplying products that match their description. To the extent the law allows, we are not responsible for indirect losses or for delays outside our control. Nothing here reduces your rights as a consumer.',
      ],
    },
    {
      id: 'law-and-contact',
      heading: 'Law and contact',
      paragraphs: [
        `These terms follow the laws of India, and the courts ${jurisdictionCity && `in ${jurisdictionCity} `}handle disputes, unless consumer law gives you another option.`,
        `Questions or complaints: ${supportEmail && `${supportEmail}, or `}write to ${[legalName || brandName, address].filter(Boolean).join(', ')}.`,
      ],
    },
  ],
});
