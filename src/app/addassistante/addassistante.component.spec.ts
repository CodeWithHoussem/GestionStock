import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddassistanteComponent } from './addassistante.component';

describe('AddassistanteComponent', () => {
  let component: AddassistanteComponent;
  let fixture: ComponentFixture<AddassistanteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddassistanteComponent]
    });
    fixture = TestBed.createComponent(AddassistanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
