import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllmedicinComponent } from './allmedicin.component';

describe('AllmedicinComponent', () => {
  let component: AllmedicinComponent;
  let fixture: ComponentFixture<AllmedicinComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AllmedicinComponent]
    });
    fixture = TestBed.createComponent(AllmedicinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
