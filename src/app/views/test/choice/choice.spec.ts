import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Choice } from './choice';

describe('Choice', () => {
  let component: Choice;
  let fixture: ComponentFixture<Choice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Choice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Choice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
