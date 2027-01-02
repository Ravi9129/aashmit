import { Component, inject, input } from '@angular/core';
import { BrandLogo } from '../brand-logo/brand-logo';
import { RouterLink } from '@angular/router';
import { NavGroup } from '../../models/navigation.model';
import { SITE_CONFIG } from '../../data/site.config';
import { StoreDetailsService } from '../../services/store-details.service';

@Component({
  selector: 'app-footer',
  imports: [BrandLogo, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly groups = input.required<readonly NavGroup[]>();
  protected readonly site = SITE_CONFIG;
  protected readonly details = inject(StoreDetailsService).details;
  protected readonly year = new Date().getFullYear();
}
