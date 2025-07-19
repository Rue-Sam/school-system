import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnerRoutineComponent } from './learner-routine.component';

describe('LearnerRoutineComponent', () => {
  let component: LearnerRoutineComponent;
  let fixture: ComponentFixture<LearnerRoutineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnerRoutineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerRoutineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
