import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { PolicyContent } from '@pages/models/policy.model';

/** Page layout for legal text: contents list plus numbered sections. */
@Component({
  selector: 'app-policy-document',
  imports: [DatePipe, PageHeader, RouterLink],
  templateUrl: './policy-document.html',
  styleUrl: './policy-document.css',
})
export class PolicyDocument {
  readonly content = input.required<PolicyContent>();
}
