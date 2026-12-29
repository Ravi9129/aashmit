import { PurchaseOrderService } from './purchase-order.service';
import { TestBed } from '@angular/core/testing';
import { addDays } from '@shared/utils/dates';
import { VendorBillService } from './vendor-bill.service';

describe('VendorBillService', () => {
  const vendor = 'sample-vendor';
  const details = { purchaseOrderId: 'PO-SAMPLE-2', invoiceNumber: 'INV-1', tax: 450 };
  let service: VendorBillService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(VendorBillService);
  });

  it('bills received stock once and is paid after approval', () => {
    expect(service.billable(vendor).map(({ id }) => id)).toEqual(['PO-SAMPLE-2']);
    expect(service.send(vendor, { ...details, purchaseOrderId: 'PO-SAMPLE-1' })).not.toBeNull();
    expect(service.send(vendor, details)).toBeNull();
    expect(service.billable(vendor)).toEqual([]);
    const { id } = service.bills()[0];
    service.markPaid(id, 'EARLY');
    expect(service.bills()[0].status).toBe('sent');
    service.approve(id);
    service.markPaid(id, 'UTR1');
    expect(service.bills()[0]).toMatchObject({ status: 'paid', reference: 'UTR1' });
    expect(service.total(vendor, 'paid')).toBe(service.amount(service.bills()[0]));
  });

  it('can be sent again after a rejection, and shows late bills', () => {
    service.send(vendor, details);
    expect(service.isLate(service.bills()[0], addDays(new Date().toISOString(), 31))).toBe(true);
    service.reject(service.bills()[0].id, 'Tax is wrong');
    expect(service.send(vendor, details)).toBeNull();
  });

  it('bills only the good pieces', () => {
    const purchase = TestBed.inject(PurchaseOrderService);
    purchase.setStatus('PO-SAMPLE-1', 'accepted');
    purchase.setStatus('PO-SAMPLE-1', 'dispatched');
    purchase.receive('PO-SAMPLE-1', { goodPieces: 40, damagedPieces: 10, note: 'Torn' });
    service.send(vendor, { ...details, purchaseOrderId: 'PO-SAMPLE-1' });
    expect(service.bills()[0].goods).toBe(40 * 260);
  });
});
