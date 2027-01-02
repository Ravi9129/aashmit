import { Component, computed, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NoticeBoard } from '@modules/team-notices/components/notice-board/notice-board';
import { ConsoleLayout } from '@shared/components/console-layout/console-layout';
import { AuthService } from '@users/core/services/auth.service';
import { SessionService } from '@users/core/services/session.service';
import { VENDOR_LINKS } from '../../../data/vendor-navigation.data';

@Component({
  selector: 'app-vendor-layout',
  imports: [ConsoleLayout, NoticeBoard, RouterOutlet],
  templateUrl: './vendor-layout.html',
  styleUrl: './vendor-layout.css',
})
export class VendorLayout {
  private readonly auth = inject(AuthService);
  private readonly sessionService = inject(SessionService);
  private readonly router = inject(Router);
  protected readonly session = computed(() => this.sessionService.sessionOf('vendor'));
  protected readonly links = VENDOR_LINKS;

  protected signOut(): void {
    void this.auth.signOut('vendor');
    void this.router.navigateByUrl('/vendor/sign-in');
  }
}
