import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_GROUPS } from '@shared/data/navigation.data';
import { SITE_CONFIG } from '@shared/data/site.config';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly groups = SITE_GROUPS;
  protected readonly site = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();
}
