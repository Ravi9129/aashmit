import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';

/** What happens after the form is sent, and what selling costs now. */
@Component({
  selector: 'app-register-steps',
  imports: [DecimalPipe],
  templateUrl: './register-steps.html',
  styleUrl: './register-steps.css',
})
export class RegisterSteps {
  protected readonly settings = inject(MarketplaceSettingsService).settings;
}
