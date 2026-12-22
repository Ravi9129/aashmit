import { TestBed } from '@angular/core/testing';
import { CustomerService } from '@users/services/customer.service';
import { sampleOrder } from '../../../../testing/sample-order';
import { DeliveryAddress } from './delivery-address';

describe('DeliveryAddress', () => {
  it('offers saved addresses', async () => {
    localStorage.clear();
    const saved = TestBed.inject(CustomerService).saveAddress('me', sampleOrder().address);
    const fixture = TestBed.createComponent(DeliveryAddress);
    fixture.componentRef.setInput('customerId', 'me');
    const chosen: string[] = [];
    fixture.componentInstance.chosen.subscribe(({ id }) => chosen.push(id));
    await fixture.whenStable();
    fixture.nativeElement.querySelector('input[type=radio]').click();
    expect(chosen).toEqual([saved.id]);
    expect(fixture.nativeElement.querySelector('app-address-form')).toBeNull();
  });
});
