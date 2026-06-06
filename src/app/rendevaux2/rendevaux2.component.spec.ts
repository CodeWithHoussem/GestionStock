import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rendevaux2Component } from './rendevaux2.component';

describe('Rendevaux2Component', () => {
  let component: Rendevaux2Component;
  let fixture: ComponentFixture<Rendevaux2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Rendevaux2Component]
    });
    fixture = TestBed.createComponent(Rendevaux2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
