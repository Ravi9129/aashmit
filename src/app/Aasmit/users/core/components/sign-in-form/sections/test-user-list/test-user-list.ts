import { Component, input, output } from '@angular/core';
import { TestUser } from '../../../../models/test-user.model';

/** Test users to try every area with. Remove when the real sign-in is connected. */

@Component({
  selector: 'app-test-user-list',
  templateUrl: './test-user-list.html',
  styleUrl: './test-user-list.css',
})
export class TestUserList {
  readonly users = input.required<readonly TestUser[]>();
  readonly chosen = output<TestUser>();
}
