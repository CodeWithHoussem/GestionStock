import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicindetaillComponent } from './medicindetaill.component';

describe('MedicindetaillComponent', () => {
  let component: MedicindetaillComponent;
  let fixture: ComponentFixture<MedicindetaillComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MedicindetaillComponent]
    });
    fixture = TestBed.createComponent(MedicindetaillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
