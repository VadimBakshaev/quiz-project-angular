import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TestService } from '../../../shared/services/test';
import { DefaultResponseType } from '../../../../types/default-response.type';
import { QuizQuestionType, QuizType } from '../../../../types/quiz.type';
import { UserResultType } from '../../../../types/user-result.type';
import { AuthService } from '../../../core/auth/auth';
import { PassTestResponseType } from '../../../../types/pass-test-response.type';
import { UserInfoType } from '../../../../types/user-info.type';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-test',
  standalone: false,
  templateUrl: './test.html',
  styleUrl: './test.scss',
})
export class TestComponent implements OnInit, OnDestroy {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly testService = inject(TestService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly subscriber: Subscription = new Subscription();

  private interval = 0;
  private userResult: UserResultType[] = [];
  protected currentQuestionIndex: number = 1;
  protected quiz = signal<QuizType | null>(null);
  protected timerSeconds = signal<number>(59);
  protected chosenAnswerId = signal<number | null>(null);

  public ngOnInit(): void {
    this.subscriber.add(this.activatedRoute.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.subscriber.add(this.testService.getQuiz(id)
          .subscribe((result: QuizType | DefaultResponseType) => {
            if ((result as DefaultResponseType).error) {
              throw new Error((result as DefaultResponseType).message);
            };
            this.quiz.set(result as QuizType);
            this.startQuiz();
          }))
      }
    }))
  }

  protected get activeQuestion(): QuizQuestionType {
    return this.quiz()?.questions[this.currentQuestionIndex - 1] as QuizQuestionType;
  }

  startQuiz() {
    this.interval = window.setInterval(() => {
      this.timerSeconds.update(value => value - 1);
      if (this.timerSeconds() === 0) {
        this.complete();
      };
    }, 1000)
  }

  protected move(action: string): void {
    const existingResult: UserResultType | undefined = this.findResult();
    if (existingResult) {
      existingResult.chosenAnswerId = this.chosenAnswerId() as number;
    } else {
      this.userResult.push({
        questionId: this.activeQuestion.id,
        chosenAnswerId: this.chosenAnswerId() as number
      });
    };

    if (action === 'next' || action === 'skip') {
      if (this.currentQuestionIndex === this.quiz()!.questions.length) {
        this.complete();
        return;
      } else {
        this.currentQuestionIndex++;
      }
    } else {
      this.currentQuestionIndex--;
    };


    const currentResult: UserResultType | undefined = this.findResult();
    if (currentResult) {
      this.chosenAnswerId.set(currentResult.chosenAnswerId);
    } else {
      this.chosenAnswerId.set(null);
    };
  };

  complete() {
    clearInterval(this.interval);
    const quizId = this.quiz()?.id;
    const user: UserInfoType | null = this.authService.getUserInfo();
    if (quizId && user?.userId) {
      this.subscriber.add(this.testService.passQuiz(quizId, user.userId, this.userResult)
        .subscribe((result) => {
          if (result) {
            if ((result as DefaultResponseType).error !== undefined) {
              throw new Error((result as DefaultResponseType).message);
            };
            user.dataId = quizId;
            user.score = (result as PassTestResponseType).score;
            user.total = (result as PassTestResponseType).total;
            this.authService.setUserInfo(user);
            this.router.navigate(['/result'], { queryParams: { id: quizId } });
          };
        }))
    }
  }

  private findResult(): UserResultType | undefined {
    return this.userResult.find(el => {
      return el.questionId === this.activeQuestion.id;
    });
  }

  public ngOnDestroy(): void {
    this.subscriber.unsubscribe();
  }
}
