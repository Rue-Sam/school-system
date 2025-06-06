import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditlearnerComponent } from './editlearner.component';

describe('EditlearnerComponent', () => {
  let component: EditlearnerComponent;
  let fixture: ComponentFixture<EditlearnerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditlearnerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditlearnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
