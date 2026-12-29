import { inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { CustomerCare } from '../models/customer-care.model';

/** Notes of the team about a shopper, and who may not pay in cash. */
@Injectable({ providedIn: 'root' })
export class CustomerCareService {
  private readonly records = inject(LocalCollectionService).open<CustomerCare>('customer-care', []);

  careFor(customerId: string): CustomerCare {
    return (
      this.records.find(customerId) ?? {
        id: customerId,
        notes: [],
        isCashOnDeliveryBlocked: false,
      }
    );
  }

  addNote(customerId: string, text: string, writtenBy: string): void {
    const care = this.careFor(customerId);
    const note = { text: text.trim(), writtenBy, on: new Date().toISOString() };
    if (note.text) this.records.save({ ...care, notes: [note, ...care.notes] });
  }

  setCashOnDelivery(customerId: string, isAllowed: boolean): void {
    this.records.save({ ...this.careFor(customerId), isCashOnDeliveryBlocked: !isAllowed });
  }
}
