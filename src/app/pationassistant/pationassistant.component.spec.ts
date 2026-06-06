import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PationassistantComponent } from './pationassistant.component';

describe('PationassistantComponent', () => {
  let component: PationassistantComponent;
  let fixture: ComponentFixture<PationassistantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PationassistantComponent]
    });
    fixture = TestBed.createComponent(PationassistantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
