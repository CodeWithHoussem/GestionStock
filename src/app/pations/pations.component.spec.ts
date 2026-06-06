import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PationsComponent } from './pations.component';

describe('PationsComponent', () => {
  let component: PationsComponent;
  let fixture: ComponentFixture<PationsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PationsComponent]
    });
    fixture = TestBed.createComponent(PationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
