import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicinpharmaComponent } from './medicinpharma.component';

describe('MedicinpharmaComponent', () => {
  let component: MedicinpharmaComponent;
  let fixture: ComponentFixture<MedicinpharmaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MedicinpharmaComponent]
    });
    fixture = TestBed.createComponent(MedicinpharmaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
