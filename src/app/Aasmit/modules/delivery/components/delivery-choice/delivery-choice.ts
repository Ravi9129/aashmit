import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { addDays } from '@shared/utils/dates';
import { DELIVERY_TIMES, MAX_LATER_DAYS } from '../../data/delivery-times.data';
import { DeliveryChoice, DeliveryTimeId } from '../../models/delivery-choice.model';

/** Day and time of the delivery, chosen at checkout. */
@Component({
  selector: 'app-delivery-choice',
  imports: [DatePipe],
  templateUrl: './delivery-choice.html',
  styleUrl: './delivery-choice.css',
})
export class DeliveryChoiceField {
  readonly earliest = input.required<Date>();
  readonly choice = input.required<DeliveryChoice>();
  readonly changed = output<DeliveryChoice>();

  protected readonly days = computed(() =>
    Array.from({ length: MAX_LATER_DAYS + 1 }, (_, laterDays) => ({
      laterDays,
      date: addDays(this.earliest().toISOString(), laterDays),
    })),
  );
  protected readonly times = Object.entries(DELIVERY_TIMES).map(([id, label]) => ({ id, label }));

  protected chooseDay(value: string): void {
    this.changed.emit({ ...this.choice(), laterDays: Number(value) });
  }

  protected chooseTime(value: string): void {
    this.changed.emit({ ...this.choice(), time: value as DeliveryTimeId });
  }
}
