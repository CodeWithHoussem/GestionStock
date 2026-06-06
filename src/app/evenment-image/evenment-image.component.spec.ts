import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvenmentImageComponent } from './evenment-image.component';

describe('EvenmentImageComponent', () => {
  let component: EvenmentImageComponent;
  let fixture: ComponentFixture<EvenmentImageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EvenmentImageComponent]
    });
    fixture = TestBed.createComponent(EvenmentImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
