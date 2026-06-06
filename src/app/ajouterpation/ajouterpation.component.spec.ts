import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterpationComponent } from './ajouterpation.component';

describe('AjouterpationComponent', () => {
  let component: AjouterpationComponent;
  let fixture: ComponentFixture<AjouterpationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterpationComponent]
    });
    fixture = TestBed.createComponent(AjouterpationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
