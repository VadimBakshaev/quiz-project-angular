import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../../core/auth/auth';
import { UserInfoType } from '../../../../types/user-info.type';
import { LogoutResponseType } from '../../../../types/logout-response.type';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly _snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);
  protected userInfo = signal<UserInfoType | null>(null);

  constructor() {
    if (this.authService.getLoggedIn()) {
      this.userInfo.set(this.authService.getUserInfo());
    }
  }

  public ngOnInit(): void {
    this.authService.isLogged$.subscribe(isLoggedIn => {
      this.userInfo.set(isLoggedIn ? this.authService.getUserInfo() : null);
    })
  }

  protected logout(): void {
    this.authService.logout().subscribe({
      next: (value: LogoutResponseType) => {
        if (value && !value.error) {
          this.authService.removeTokens();
          this.authService.removeUser();
          this._snackBar.open('Вы вышли из системы');
          this.router.navigate(['/']);
        } else {
          this._snackBar.open('Ошибка при выходе из системы');
          console.log(value.message);
        };
      },
      error: (error: HttpErrorResponse) => {
        this._snackBar.open('Ошибка при выходе из системы');
        console.log(error);
      }
    });
  }
}
