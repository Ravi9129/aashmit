import { Component, computed, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NoticeBoard } from '@modules/team-notices/components/notice-board/notice-board';
import { ConsoleLayout } from '@shared/components/console-layout/console-layout';
import { AuthService } from '@users/core/services/auth.service';
import { SessionService } from '@users/core/services/session.service';
import { LOGISTIC_LINKS } from '../../data/logistic-navigation.data';

@Component({
  selector: 'app-logistic-layout',
  imports: [ConsoleLayout, NoticeBoard, RouterOutlet],
  templateUrl: './logistic-layout.html',
  styleUrl: './logistic-layout.css',
})
export class LogisticLayout {
  private readonly auth = inject(AuthService);
  private readonly sessionService = inject(SessionService);
  private readonly router = inject(Router);
  protected readonly session = computed(() => this.sessionService.sessionOf('logistic'));
  protected readonly links = LOGISTIC_LINKS;

  protected signOut(): void {
    void this.auth.signOut('logistic');
    void this.router.navigateByUrl('/logistic/sign-in');
  }
}
