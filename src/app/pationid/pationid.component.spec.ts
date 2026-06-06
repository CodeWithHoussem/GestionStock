import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PationidComponent } from './pationid.component';

describe('PationidComponent', () => {
  let component: PationidComponent;
  let fixture: ComponentFixture<PationidComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PationidComponent]
    });
    fixture = TestBed.createComponent(PationidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
