import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Coupon, CouponDraft } from '../models/coupon.model';

/** The master team sees every coupon, a seller only the own ones. */
type CouponTeam = 'master' | 'seller';

@Injectable({ providedIn: 'root' })
export class CouponService {
  private readonly api = inject(ApiClient);

  list(team: CouponTeam): ApiData<Coupon[]> {
    return this.api.load<Coupon[]>(() => `/${team}/coupons`, []);
  }

  add(team: CouponTeam, draft: CouponDraft): Promise<void> {
    return this.api.send(this.api.post(`/${team}/coupons`, draft));
  }

  setActive(team: CouponTeam, { couponId, ...coupon }: Coupon, isActive: boolean): Promise<void> {
    return this.api.send(this.api.put(`/${team}/coupons/${couponId}`, { ...coupon, isActive }));
  }
}
