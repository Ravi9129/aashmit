import { Component, input, linkedSignal, output } from '@angular/core';
import { sectionOf, STAFF_PATH } from '../../core/services/master-access.service';
import { MASTER_LINKS } from '../../data/master-navigation.data';
import { STAFF_TEMPLATES } from '../../data/staff.data';

/** Boxes for the parts of the master area, with ready choices for common jobs. */

@Component({
  selector: 'app-staff-sections',
  templateUrl: './staff-sections.html',
  styleUrl: './staff-sections.css',
})
export class StaffSections {
  readonly sections = input<readonly string[]>([]);
  readonly actionLabel = input.required<string>();
  readonly saved = output<string[]>();

  protected readonly templates = STAFF_TEMPLATES;
  /** One right can open two pages, such as returns and return reasons. */
  protected readonly options = MASTER_LINKS.filter(
    ({ path }) => path !== '/master' && path !== STAFF_PATH,
  )
    .map(({ path, label }) => ({ section: sectionOf(path), label }))
    .filter(
      ({ section }, index, all) => all.findIndex((item) => item.section === section) === index,
    );
  protected readonly chosen = linkedSignal(() => [...this.sections()]);

  protected toggle(section: string): void {
    this.chosen.update((chosen) =>
      chosen.includes(section) ? chosen.filter((item) => item !== section) : [...chosen, section],
    );
  }
}
