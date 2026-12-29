import { Component, input } from '@angular/core';
import { SizeGuideTable } from '../../models/size-guide.model';

@Component({
  selector: 'app-size-guide',
  templateUrl: './size-guide.html',
  styleUrl: './size-guide.css',
})
export class SizeGuide {
  readonly table = input.required<SizeGuideTable>();
}
