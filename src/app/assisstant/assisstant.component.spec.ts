import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssisstantComponent } from './assisstant.component';

describe('AssisstantComponent', () => {
  let component: AssisstantComponent;
  let fixture: ComponentFixture<AssisstantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssisstantComponent]
    });
    fixture = TestBed.createComponent(AssisstantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
