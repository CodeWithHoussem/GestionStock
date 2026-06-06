import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorbodyComponent } from './doctorbody.component';

describe('DoctorbodyComponent', () => {
  let component: DoctorbodyComponent;
  let fixture: ComponentFixture<DoctorbodyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DoctorbodyComponent]
    });
    fixture = TestBed.createComponent(DoctorbodyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
