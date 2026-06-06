import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RendevauxidComponent } from './rendevauxid.component';

describe('RendevauxidComponent', () => {
  let component: RendevauxidComponent;
  let fixture: ComponentFixture<RendevauxidComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RendevauxidComponent]
    });
    fixture = TestBed.createComponent(RendevauxidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
