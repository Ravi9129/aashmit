import { Component, input } from '@angular/core';
import { BrandLogo } from '../brand-logo/brand-logo';
import { RouterLink } from '@angular/router';
import { NavGroup } from '../../models/navigation.model';
import { SITE_CONFIG } from '../../data/site.config';

@Component({
  selector: 'app-footer',
  imports: [BrandLogo, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly groups = input.required<readonly NavGroup[]>();
  protected readonly site = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();
}
