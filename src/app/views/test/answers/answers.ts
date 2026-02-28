import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { UserInfoType } from '../../../../types/user-info.type';
import { AuthService } from '../../../core/auth/auth';
import { TestService } from '../../../shared/services/test';
import { ResultQuizType } from '../../../../types/result-quiz.type';
import { DefaultResponseType } from '../../../../types/default-response.type';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-answers',
  standalone: false,
  templateUrl: './answers.html',
  styleUrl: './answers.scss',
})
export class AnswersComponent implements OnInit, OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly testService = inject(TestService);
  private subscriber: Subscription | null = null;

  protected user: UserInfoType | null = this.authService.getUserInfo();
  protected quiz = signal<ResultQuizType | null>(null);

  public ngOnInit(): void {
    if (this.user?.dataId && this.user.userId) {
      this.subscriber = this.testService.getResults(this.user.dataId, this.user.userId)
        .subscribe((result) => {
          if ((result as DefaultResponseType).error !== undefined) {
            throw new Error((result as DefaultResponseType).message);
          };
          this.quiz.set(result as ResultQuizType);          
        })

    }
  }

  public ngOnDestroy(): void {
    this.subscriber?.unsubscribe();
  }
}

