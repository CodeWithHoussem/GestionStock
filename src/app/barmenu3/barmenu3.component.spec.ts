import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Barmenu3Component } from './barmenu3.component';

describe('Barmenu3Component', () => {
  let component: Barmenu3Component;
  let fixture: ComponentFixture<Barmenu3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Barmenu3Component]
    });
    fixture = TestBed.createComponent(Barmenu3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
