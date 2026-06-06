import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssistanthomeComponent } from './assistanthome.component';

describe('AssistanthomeComponent', () => {
  let component: AssistanthomeComponent;
  let fixture: ComponentFixture<AssistanthomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssistanthomeComponent]
    });
    fixture = TestBed.createComponent(AssistanthomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
