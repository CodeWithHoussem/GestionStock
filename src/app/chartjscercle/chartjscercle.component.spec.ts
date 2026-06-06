import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartjscercleComponent } from './chartjscercle.component';

describe('ChartjscercleComponent', () => {
  let component: ChartjscercleComponent;
  let fixture: ComponentFixture<ChartjscercleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChartjscercleComponent]
    });
    fixture = TestBed.createComponent(ChartjscercleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
