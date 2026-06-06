import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicinuserComponent } from './medicinuser.component';

describe('MedicinuserComponent', () => {
  let component: MedicinuserComponent;
  let fixture: ComponentFixture<MedicinuserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MedicinuserComponent]
    });
    fixture = TestBed.createComponent(MedicinuserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
