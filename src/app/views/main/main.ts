import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../core/auth/auth';

@Component({
  selector: 'app-main',
  standalone: false,
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class MainComponent implements OnInit {
  private readonly authService = inject(AuthService);
  protected link = signal<string>('');

  public ngOnInit(): void {
    this.link.set(this.authService.getLoggedIn() ? '/choice' : 'signup');
  }
}
