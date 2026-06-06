import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PationpharmaComponent } from './pationpharma.component';

describe('PationpharmaComponent', () => {
  let component: PationpharmaComponent;
  let fixture: ComponentFixture<PationpharmaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PationpharmaComponent]
    });
    fixture = TestBed.createComponent(PationpharmaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
