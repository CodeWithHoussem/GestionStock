import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddmedicinComponent } from './addmedicin.component';

describe('AddmedicinComponent', () => {
  let component: AddmedicinComponent;
  let fixture: ComponentFixture<AddmedicinComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddmedicinComponent]
    });
    fixture = TestBed.createComponent(AddmedicinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
