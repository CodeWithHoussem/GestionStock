import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RendevauxpharmComponent } from './rendevauxpharm.component';

describe('RendevauxpharmComponent', () => {
  let component: RendevauxpharmComponent;
  let fixture: ComponentFixture<RendevauxpharmComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RendevauxpharmComponent]
    });
    fixture = TestBed.createComponent(RendevauxpharmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
