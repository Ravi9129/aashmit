import { ProductCardAnswer } from './product-answer.model';

/** What a shopper waits for, as the API sends it. */
export interface CustomerAlertsAnswer {
  stockAlerts: {
    variant: {
      productVariantId: number;
      slug: string;
      name: string;
      color: string;
      size: string | null;
    };
    isReady: boolean;
  }[];
  priceAlerts: { product: ProductCardAnswer; priceWhenAsked: number; isReady: boolean }[];
}
