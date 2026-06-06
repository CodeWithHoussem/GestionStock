import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Barmenu2Component } from './barmenu2.component';

describe('Barmenu2Component', () => {
  let component: Barmenu2Component;
  let fixture: ComponentFixture<Barmenu2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Barmenu2Component]
    });
    fixture = TestBed.createComponent(Barmenu2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
