import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { addDays } from '@shared/utils/dates';
import { DeliveryTimeService } from '../../services/delivery-time.service';
import { DeliveryChoice } from '../../models/delivery-choice.model';

/** Day and time of the delivery, chosen at checkout. */
@Component({
  selector: 'app-delivery-choice',
  imports: [DatePipe],
  templateUrl: './delivery-choice.html',
  styleUrl: './delivery-choice.css',
})
export class DeliveryChoiceField {
  readonly earliest = input.required<string>();
  readonly choice = input.required<DeliveryChoice>();
  readonly changed = output<DeliveryChoice>();

  protected readonly choices = inject(DeliveryTimeService).choices.value;
  protected readonly days = computed(() =>
    Array.from({ length: this.choices().maxLaterDays + 1 }, (_, laterDays) => ({
      laterDays,
      date: addDays(this.earliest(), laterDays),
    })),
  );

  protected chooseDay(value: string): void {
    this.changed.emit({ ...this.choice(), laterDays: Number(value) });
  }

  protected chooseTime(value: string): void {
    this.changed.emit({ ...this.choice(), deliveryTimeId: Number(value) || null });
  }
}
