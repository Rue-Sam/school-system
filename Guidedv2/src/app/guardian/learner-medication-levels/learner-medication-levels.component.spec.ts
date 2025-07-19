import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnerMedicationLevelsComponent } from './learner-medication-levels.component';

describe('LearnerMedicationLevelsComponent', () => {
  let component: LearnerMedicationLevelsComponent;
  let fixture: ComponentFixture<LearnerMedicationLevelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnerMedicationLevelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerMedicationLevelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
