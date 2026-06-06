import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaqtsComponent } from './faqts.component';

describe('FaqtsComponent', () => {
  let component: FaqtsComponent;
  let fixture: ComponentFixture<FaqtsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FaqtsComponent]
    });
    fixture = TestBed.createComponent(FaqtsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
