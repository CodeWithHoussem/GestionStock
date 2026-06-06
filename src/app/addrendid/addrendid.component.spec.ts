import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddrendidComponent } from './addrendid.component';

describe('AddrendidComponent', () => {
  let component: AddrendidComponent;
  let fixture: ComponentFixture<AddrendidComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddrendidComponent]
    });
    fixture = TestBed.createComponent(AddrendidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
