import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllpationComponent } from './allpation.component';

describe('AllpationComponent', () => {
  let component: AllpationComponent;
  let fixture: ComponentFixture<AllpationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AllpationComponent]
    });
    fixture = TestBed.createComponent(AllpationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
