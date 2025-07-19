import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnerPrescriptionNotesComponent } from './learner-prescription-notes.component';

describe('LearnerPrescriptionNotesComponent', () => {
  let component: LearnerPrescriptionNotesComponent;
  let fixture: ComponentFixture<LearnerPrescriptionNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnerPrescriptionNotesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerPrescriptionNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
