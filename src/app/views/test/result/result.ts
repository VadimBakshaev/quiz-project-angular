import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/auth/auth';
import { UserInfoType } from '../../../../types/user-info.type';

@Component({
  selector: 'app-result',
  standalone: false,
  templateUrl: './result.html',
  styleUrl: './result.scss',
})
export class ResultComponent {
  private readonly authService = inject(AuthService);
  protected user: UserInfoType | null = this.authService.getUserInfo();
}
