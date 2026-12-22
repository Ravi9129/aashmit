import { TestBed } from '@angular/core/testing';
import { CourierService } from './courier.service';

describe('CourierService', () => {
  it('offers only active couriers for new shipments', () => {
    localStorage.clear();
    const service = TestBed.inject(CourierService);
    service.add('City Riders', '9000000005');
    service.setActive('sample-courier', false);
    expect(service.activeCouriers().map(({ name }) => name)).toEqual([
      'Aasmit delivery',
      'City Riders',
    ]);
  });
});
