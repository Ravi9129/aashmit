import { Component, inject } from '@angular/core';
import { PageContentService } from '@pages/services/page-content.service';
import { PolicyDocument } from '@pages/components/policy-document/policy-document';

@Component({
  selector: 'app-terms-conditions-page',
  imports: [PolicyDocument],
  templateUrl: './terms-conditions-page.html',
  styleUrl: './terms-conditions-page.css',
})
export class TermsConditionsPage {
  protected readonly terms = inject(PageContentService).termsConditions;
}
