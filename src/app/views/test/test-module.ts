import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TestRoutingModule } from './test-routing-module';
import { ChoiceComponent } from './choice/choice';
import { TestComponent } from './test/test';
import { ResultComponent } from './result/result';
import { AnswersComponent } from './answers/answers';


@NgModule({
  declarations: [
    ChoiceComponent,
    TestComponent,
    ResultComponent,
    AnswersComponent
  ],
  imports: [
    CommonModule,
    TestRoutingModule
  ]
})
export class TestModule { }
