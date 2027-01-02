import { Component, inject, input, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { Pager } from '@shared/components/pager/pager';
import { TeamScope } from '../../models/team-scope.model';
import { ReturnRequestService } from '../../services/return-request.service';
import { ReturnTable } from '../return-table/return-table';

@Component({
  selector: 'app-team-returns-page',
  imports: [ConsolePage, Pager, ReturnTable],
  templateUrl: './team-returns-page.html',
  styleUrl: './team-returns-page.css',
})
export class TeamReturnsPage {
  readonly heading = input.required<string>();
  readonly scope = input.required<TeamScope>();

  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly returns = inject(ReturnRequestService).requests(this.scope, () => ({
    page: this.page(),
    pageSize: this.pageSize,
  }));
}
