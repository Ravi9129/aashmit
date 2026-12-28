import { Component, computed, DestroyRef, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ActivityLogService } from '@modules/activity/services/activity-log.service';
import { ConsoleLayout } from '@shared/components/console-layout/console-layout';
import { SessionService } from '@users/core/services/session.service';
import { MasterAccessService } from '../../services/master-access.service';

@Component({
  selector: 'app-master-layout',
  imports: [ConsoleLayout, RouterOutlet],
  templateUrl: './master-layout.html',
  styleUrl: './master-layout.css',
})
export class MasterLayout {
  private readonly sessionService = inject(SessionService);
  private readonly router = inject(Router);
  protected readonly session = computed(() => this.sessionService.sessionOf('master'));
  protected readonly links = inject(MasterAccessService).links;

  constructor() {
    inject(DestroyRef).onDestroy(inject(ActivityLogService).startRecording());
  }

  protected signOut(): void {
    this.sessionService.signOut('master');
    void this.router.navigateByUrl('/master/sign-in');
  }
}
