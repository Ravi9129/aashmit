import { Component, inject } from '@angular/core';
import { PageContentService } from '@pages/services/page-content.service';
import { PolicyDocument } from '@pages/components/policy-document/policy-document';

@Component({
  selector: 'app-privacy-policy-page',
  imports: [PolicyDocument],
  templateUrl: './privacy-policy-page.html',
  styleUrl: './privacy-policy-page.css',
})
export class PrivacyPolicyPage {
  protected readonly policy = inject(PageContentService).privacyPolicy;
}
