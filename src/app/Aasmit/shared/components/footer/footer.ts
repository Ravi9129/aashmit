import { Component } from '@angular/core';
import { BrandLogo } from '../brand-logo/brand-logo';
import { RouterLink } from '@angular/router';
import { SITE_GROUPS } from '../../data/navigation.data';
import { SITE_CONFIG } from '../../data/site.config';

@Component({
  selector: 'app-footer',
  imports: [BrandLogo, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly groups = SITE_GROUPS;
  protected readonly site = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();
}
