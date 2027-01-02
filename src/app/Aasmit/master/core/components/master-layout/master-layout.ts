import { Component, computed, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ConsoleLayout } from '@shared/components/console-layout/console-layout';
import { AuthService } from '@users/core/services/auth.service';
import { SessionService } from '@users/core/services/session.service';
import { MasterAccessService } from '../../services/master-access.service';

@Component({
  selector: 'app-master-layout',
  imports: [ConsoleLayout, RouterOutlet],
  templateUrl: './master-layout.html',
  styleUrl: './master-layout.css',
})
export class MasterLayout {
  private readonly auth = inject(AuthService);
  private readonly sessionService = inject(SessionService);
  private readonly router = inject(Router);
  protected readonly session = computed(() => this.sessionService.sessionOf('master'));
  protected readonly links = inject(MasterAccessService).links;

  protected signOut(): void {
    void this.auth.signOut('master');
    void this.router.navigateByUrl('/master/sign-in');
  }
}
