import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { CouponService } from '@master/services/coupon.service';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { ActivityLogService } from './activity-log.service';

describe('ActivityLogService', () => {
  it('follows master changes only while recording and in the master area', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    const log = TestBed.inject(ActivityLogService);
    const coupons = TestBed.inject(CouponService);
    TestBed.inject(SessionService).signIn(TEST_USERS[1]);
    const stop = log.startRecording();
    coupons.setActive('AASMIT10', false);
    expect(log.activities()).toEqual([]);
    await TestBed.inject(Router).navigateByUrl('/master/coupons');
    coupons.setActive('AASMIT10', true);
    expect(log.activities()[0]).toMatchObject({
      person: TEST_USERS[1].name,
      area: 'Coupons',
      recordId: 'AASMIT10',
      change: 'isActive: true',
    });
    stop();
    coupons.setActive('AASMIT10', false);
    expect(log.activities().length).toBe(1);
  });
});
