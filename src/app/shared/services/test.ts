import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { QuizListType } from '../../../types/quiz-list.type';
import { TestResultsType } from '../../../types/test-results.type';
import { DefaultResponseType } from '../../../types/default-response.type';
import { QuizType } from '../../../types/quiz.type';
import { UserResultType } from '../../../types/user-result.type';
import { PassTestResponseType } from '../../../types/pass-test-response.type';
import { ResultQuizType } from '../../../types/result-quiz.type';

@Injectable({
  providedIn: 'root',
})
export class TestService {
  private readonly http = inject(HttpClient);

  public getQuizzes(): Observable<QuizListType[]> {
    return this.http.get<QuizListType[]>(environment.apiHost + 'tests');
  }

  public getUserResults(userId: number): Observable<TestResultsType[] | DefaultResponseType> {
    return this.http.get<TestResultsType[] | DefaultResponseType>(environment.apiHost + 'tests/results?userId=' + userId);
  }

  public getQuiz(id: number | string): Observable<QuizType | DefaultResponseType> {
    return this.http.get<QuizType | DefaultResponseType>(environment.apiHost + 'tests/' + id);
  }

  public passQuiz(id: number | string, userId: number | string, userResult: UserResultType[]): Observable<PassTestResponseType | DefaultResponseType> {
    return this.http.post<PassTestResponseType | DefaultResponseType>(environment.apiHost + 'tests/' + id + '/pass', {
      userId: userId,
      results: userResult
    });
  }

  public getResults(dataId: number | string, userId: number | string): Observable<ResultQuizType | DefaultResponseType> {
    return this.http.get<ResultQuizType | DefaultResponseType>(environment.apiHost + 'tests/' + dataId + '/result/details?userId=' + userId);
  }
}
