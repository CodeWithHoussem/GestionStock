import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdonanceComponent } from './ordonance.component';

describe('OrdonanceComponent', () => {
  let component: OrdonanceComponent;
  let fixture: ComponentFixture<OrdonanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OrdonanceComponent]
    });
    fixture = TestBed.createComponent(OrdonanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
