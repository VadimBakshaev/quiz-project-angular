import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { TestService } from '../../../shared/services/test';
import { QuizListType } from '../../../../types/quiz-list.type';
import { AuthService } from '../../../core/auth/auth';
import { DefaultResponseType } from '../../../../types/default-response.type';
import { TestResultsType } from '../../../../types/test-results.type';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-choice',
  standalone: false,
  templateUrl: './choice.html',
  styleUrl: './choice.scss',
})
export class ChoiceComponent implements OnInit, OnDestroy {
  private readonly testService = inject(TestService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private subscriber: Subscription = new Subscription();

  protected quizzes = signal<QuizListType[]>([]);

  public ngOnInit(): void {
    const user = this.authService.getUserInfo();

    this.subscriber.add(this.testService.getQuizzes().subscribe((data: QuizListType[]) => {
      this.quizzes.set(data);

      if (user) {
        this.subscriber.add(this.testService.getUserResults(user.userId)
          .subscribe((result: TestResultsType[] | DefaultResponseType) => {
            if (result) {
              if ((result as DefaultResponseType).error !== undefined) {
                throw new Error((result as DefaultResponseType).message);
              };
              const testResults = result as TestResultsType[];
              if (testResults) {
                this.quizzes.set(this.quizzes().map(quiz => {
                  const foundItem: TestResultsType | undefined = testResults.find(
                    (item: TestResultsType) => item.testId === quiz.id);
                  return {
                    ...quiz,
                    results: foundItem ? `${foundItem.score}/${foundItem.total}` : ''
                  }
                }));
              }
            };
          }))
      }
    }));
  }

  protected chooseQuiz(id: number): void {
    this.router.navigate(['/test', id]);
  }

  public ngOnDestroy(): void {
    this.subscriber.unsubscribe();
  }
}
